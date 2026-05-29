import bcrypt from 'bcrypt';
import crypto from 'crypto';
import User from '../models/user.js';

const saltRounds = 10;

export const registerUser = async (req, res) => {
    try {
            const{userName, email, password} = req.body;
            
            if(!userName || !email || !password) {
                return res.status(400).json({message : 'userName, email and password are required'});
            }
            
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ message: 'Email already exists'});
            }

            const salt = bcrypt.genSaltSync(saltRounds);
            const hashedPassword = bcrypt.hashSync(password, saltRounds);

            const newUser = new User({ userName, email, password: hashedPassword, salt:"managed_by_bcrypt"});
            await newUser.save();

            res.status(201).json({
                message: 'User registered succesfully',
                data: {id: newUser._id, userName: newUser.userName, email: newUser.email}
            });
    }    catch (error) {
        res.status(500).json({ message: 'Error registering user', error: error.message});
    }   
};

export const loginUser = async (req, res) => {
    try{
        const { email, password} = req.body;
        if (!email || !password) {
            return res.status(400).json({message: 'Email and password are required'});
        }
        const currentUser = await User.findOne({email});
        if (!currentUser) {
            return res.status(401).json({message:'Invalid email or password'});
        }

        const hashingPasswordLogin = bcrypt.compareSync(password, currentUser.password);
        if(!hashingPasswordLogin){
            return res.status(401).json({message:'Invalid email or password'});
        }
        const randomString = crypto.randomBytes(16).toString('hex');
        const generatedApikey = `mern-${currentUser._id}-${currentUser.email}-${randomString}`;
        
        currentUser.apiKey = generatedApikey;
        await currentUser.save();
        res.status(200).json({
            message:'Login Succesfully',
            apikey: generatedApikey
        });
    } catch (error){
        res.status(500).json({message:'Error login', error:error.message});
    }
};