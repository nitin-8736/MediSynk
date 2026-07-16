import jwt from 'jsonwebtoken'

// User Authentication

const authUser = async (req, res, next) => {
    try {
        const { token } = req.headers

        if (!token) {
            return res.json({
                success: false,
                message: "Unauthorized details, Please Login Again"
            })
        }

        const token_decode = jwt.verify(token, process.env.JWT_SECRET)

        req.userId = token_decode.userId

        next()

    } catch (error) {
        console.log(error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

export default authUser;