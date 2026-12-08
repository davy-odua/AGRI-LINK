
const register = async(req, res) => {
    const {firstName, lastName, email, password} = req.body;

    if(!firstName || !lastName || !email || !password){
        return res.json({success:false, message: "All Fields are required"});
    }

}





