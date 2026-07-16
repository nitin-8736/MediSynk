import jwt from 'jsonwebtoken'

// Doctor Authentication

const authDoctor = async (req, res, next) => {
    try {

        const { dtoken } = req.headers

        if (!dtoken) {
            return res.json({
                success: false,
                message: "Unauthorized details, Please Login Again"
            })
        }

        const token_decode = jwt.verify(dtoken, process.env.JWT_SECRET)

        req.docId = token_decode.docId

        next()

    } catch (error) {
        console.log(error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

export default authDoctor;