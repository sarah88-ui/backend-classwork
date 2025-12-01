import cohortFour from "../model/user.js"
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

//REGISTER USER
export const createStudents = async ( req, res) => {
    const {
        name,email,phoneNumber,password,country,state,userName
    } = req.body
    try{  
    //check if email exist
    const exist = await cohortFour.findOne({email})
    if (exist) return res.status(400).json
    ({message: "Email Already Exists"})

    //check if user name exist
    const userName = await cohortFour.findOne({userName})
    if (userName) return res.status(400).json
    ({message: "User Name Already Exists"})

    //check if phone number exist
    const  phone = await cohortFour.findOne({phoneNumber})
    if (phone) return res.status(400).json
    ({message: "Phone Number Already Exists"})

    //Hash password
    const salt = await bcrypt.gensalt(10)
    const hashPassword = await bcrypt.hash(password, salt)

    //create user
    const students = await cohortFour.create({
        name,
        email,
        phoneNumber,
        password,
        country,
        state, userName
    })
    return res.status(201).json ({
        message:"Registration Successful", students
    })
    } catch (error) {
        console.error(error)
        res.status(500).json({message:"Server Error", error})
    }
}
//get all user
export const getAllStudents = async (req, res) => {
    try {
        let students = await cohortFour.find().select('-password')
        res.status(200).json(students)
    } catch (error) {
        res.status(500).json({message:"sever error", error})
    }
}

//LOGIN
export const loginUser = async ( req, res) => {
    const {email, password} = res.body
    try {
        //check user exist
        const user = await cohortFour.findOne({email})
        if(!user) return res.send(404).json({message: "email not found"})

            //compare password
            const isMatch = await bcrypt.compare(password, user, password)
            if(!isMatch) return res.send(400).json
            ({message: "incorrect password"})
            const token = jwt.sign({id:user._id}, process.env.
            SECRET_KEY, {expiresIn: '1hr'})

            res.status(200).json({message:"login successful",
            token,
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
            phoneNumber:user.phoneNumber
        }
    })
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

//get user by id

export const getUserById = async (req, res) =>{

    const userId = req.params.id

    try {
        const user = await cohortFour.findById(userId).select('-password')
        if(!user) return res.status(404.).json({message:"user not found"})
            res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

//update user
export const updateUser = async (req, res) => {
let userId = req.params.id
const {name, email, phoneNumber, password, country,state} = req.body
try {
    let user = await cohortFour.findById(userId)
    if (!user) return res.status(404).json({message:"user not found"})

        //update only provided field
    user.name = name || user.name
    user.email = email || user.email
    user.phoneNumber = phoneNumber || user.phoneNumber
    user.password = password || user.password
    user.country = country || user.country
    user.state = state || user.state
    await user.save()
    res.status(200).json({
        message:"user successfully updated", 
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
            password:user.password,
            country:user.country,
            state:user.state

        }
    })

} catch (error) {
    res.status(500).json({message:error.message})
}
}

export const deleteUser = async (req, res) =>{
    const userId = req.params.id

    try {
        const user = await cohortFour.findById(userId)
        if (!user) return res.status(404).json({message:"user does not exsist"})
            await user.deleteOne()
        res.status(202).json({message:"user deleted successfully"})

    } catch (error) {
       res.status(500).json({message:error.message}) 
    }
}