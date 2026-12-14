import jwt from 'jsonwebtoken'

export const adminLogin = async (req, res) => {
    try{
        const { email, password } = req.body
        if(email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD){
            return res.status(401).json({ message: 'Invalid email or password' })
        }
        const token = jwt.sign({email}, process.env.JWT_SECRET, { expiresIn: '1h' })
        res.status(200).json({ message: 'Admin login successful', token })

    }
    catch(error){
        console.error('Error occurred while admin login:', error)
        res.status(500).json({ message: 'Internal server error' })
    }
}
