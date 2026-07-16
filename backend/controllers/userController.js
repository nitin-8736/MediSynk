import dotenv from "dotenv";
dotenv.config();
import validator from 'validator'
import bcrypt from 'bcrypt'
import userModel from '../models/userModel.js'
import jwt from 'jsonwebtoken'
import { v2 as cloudinary } from 'cloudinary'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'
import Razorpay from 'razorpay';

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!name || !password || !email) {
            return res.json({
                success: false,
                message: 'Missing Details'
            })
        }
        // Validating Email
        if (!validator.isEmail(email)) {
            return res.json({
                success: false,
                message: 'Enter a Valid Email'
            })
        }
        // Validating Strong Password
        if (password.length < 8) {
            return res.json({
                success: false,
                message: 'Enter a Strong Password'
            })
        }

        // Hashing Password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const userData = {
            name,
            email,
            password: hashedPassword
        }

        const newUser = new userModel(userData)
        const user = await newUser.save()

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET)

        res.json({
            success: true,
            token
        })

    } catch (error) {
        console.log(error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

// User Login API 
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })

        if (!user) {
            return res.json({
                success: false,
                message: 'User does not exist'
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (isMatch) {
            const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET)
            res.json({
                success: true,
                token
            })
        } else {
            res.json({
                success: false,
                message: 'Invalid Credentials'
            })
        }

    } catch (error) {
        console.log(error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

//Getting User Profile Data
const getProfile = async (req, res) => {
    try {
        const userId = req.userId
        const userData = await userModel.findById(userId).select('-password')
        res.json({
            success: true,
            userData
        })

    } catch (error) {
        console.log(error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

//Update User Profile
const updateProfile = async (req, res) => {
    try {
        const userId = req.userId
        await userModel.findById(userId)
        const { name, phone, address, dob, gender } = req.body
        const imageFile = req.file

        await userModel.findByIdAndUpdate(
            userId,
            { name, phone, address: typeof address === "string" ? JSON.parse(address) : address, dob, gender },
            { returnDocument: "after" }
        )
        if (imageFile) {
            const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: 'image' })
            const imageURL = imageUpload.secure_url
            await userModel.findByIdAndUpdate(userId, { image: imageURL })
        }
        res.json({
            success: true,
            message: "Profile Updated"
        })

    } catch (error) {
        console.log("ERROR:", error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

//Booking Appointment Api

const bookAppointment = async (req, res) => {
    try {
        const userId = req.userId
        const { docId, slotDate, slotTime } = req.body
        const docData = await doctorModel.findById(docId).select('-password')

        if (!docData.available) {
            return res.json({
                success: false,
                message: 'Doctor not Available'
            })
        }
        let slots_booked = docData.slots_booked

        //Slot Availability Checking
        if (slots_booked[slotDate]) {
            if (slots_booked[slotDate].includes(slotTime)) {
                return res.json({
                    success: false,
                    message: 'Slots not Available'
                })
            } else {
                slots_booked[slotDate].push(slotTime)
            }
        } else {
            slots_booked[slotDate] = []
            slots_booked[slotDate].push(slotTime)
        }

        const userData = await userModel.findById(userId).select('-password')
        delete docData.slots_booked

        const appointmentData = {
            userId,
            docId,
            userData,
            docData,
            amount: docData.fees,
            slotTime,
            slotDate,
            date: Date.now()
        }

        const newAppointment = new appointmentModel(appointmentData)
        await newAppointment.save()

        //Save new slotData in  docData

        await doctorModel.findByIdAndUpdate(docId, { slots_booked })
        res.json({
            success: true,
            message: 'Appointment Booked'
        })

    } catch (error) {
        console.log("ERROR:", error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

//User Appointments API (frontend)
const listAppointment = async (req, res) => {
    try {
        const userId = req.userId
        const appointments = await appointmentModel.find({ userId })
        res.json({
            success: true,
            appointments
        })
    } catch (error) {
        console.log("ERROR:", error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

//Cancel Appointment
const cancelAppointment = async (req, res) => {
    try {
        const userId = req.userId
        const { appointmentId } = req.body

        const appointmentData = await appointmentModel.findById(appointmentId)
        // verify appointment user
        if (appointmentData.userId !== userId) {
            return res.json({
                success: false,
                message: 'Unauthorized Action'
            })
        }
        await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true })

        //releasing doctor slot
        const { docId, slotDate, slotTime } = appointmentData
        const doctorData = await doctorModel.findById(docId)
        let slots_booked = doctorData.slots_booked

        slots_booked[slotDate] = slots_booked[slotDate].filter(e => e !== slotTime)
        await doctorModel.findByIdAndUpdate(docId, { slots_booked })
        res.json({
            success: true,
            message: 'Appointment Cancelled'
        })

    } catch (error) {
        console.log("ERROR:", error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

const getRazorpayInstance = () => {
    return new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
};

const razorpayInstance = getRazorpayInstance();

// //Razorpay Payment of Appointment API
const paymentRazorpay = async (req, res) => {

    try {
        const { appointmentId } = req.body
        const appointmentData = await appointmentModel.findById(appointmentId)

        if (!appointmentData || appointmentData.cancelled) {
            return res.json({
                success: false,
                message: "Appointment Cancelled or not found"
            })
        }
        //creating options for razorpay
        const options = {
            amount: appointmentData.amount * 100,
            currency: process.env.CURRENCY,
            receipt: appointmentId,
        }
        //creation of an order
        const order = await razorpayInstance.orders.create(options)
        res.json({
            success: true,
            order
        })

    } catch (error) {
        console.log("ERROR:", error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

// Verify RazorPay Payment 
const verifyRazorpay = async (req, res) => {
    try {
        const { razorpay_order_id } = req.body
        const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id)
        if (orderInfo.status === 'paid') {
            await appointmentModel.findByIdAndUpdate(orderInfo.receipt, { payment: true })
            res.json({
                success: true,
                message: "Payment Successful"
            })
        } else {
            res.json({
                success: false,
                message: "Payment Failed"
            })
        }
    } catch (error) {
        console.log("ERROR:", error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

export { registerUser, loginUser, getProfile, updateProfile, bookAppointment, listAppointment, cancelAppointment, paymentRazorpay, verifyRazorpay }