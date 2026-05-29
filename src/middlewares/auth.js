import User from '../models/user.js';

const authMiddleware = async(req, res, next) => {
    try{
        const {apiKey} = req.query;
        
        if(!apiKey) {
            return res.status(401).json({message: 'Authentication failed: apiKey is missing '});
        }

        const parts = apiKey.split('-');
        if (parts[0] !== 'mern' || parts.length !== 4) {
            return res.status(401).json({message:'Authentication failed: Invalid apiKey format'});
        }

        const [_, userId, email] = parts;
        const currentUser = await User.findOne({ _id:userId, email:email, apiKey: apiKey });

        if (!currentUser) {
            return res.status(401).json({message:'Authentication failed: User is not logged in or apiKey is invalid '});
        }

        req.user = currentUser;
        next();
    }catch (error){
        res.status(500).json({message: 'Internal Server error',error:error.message});
    }
};
export default authMiddleware;