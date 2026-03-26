import User from "../models/User.js";
import Card from "../models/Card.js";
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) return res.status(404).json({ message: "user not found !!" });
    const card = await Card.findOne({ user: req.user._id });
    res.json({
      ...user.toObject(),
      card: card
        ? {
            balance: card.balance,
            cardNumber: card.cardNumber,
            cvv: card.cvv,
            expiryDate: card.expiryDate,
          }
        : null,
    });
  } catch (er) {
    res.status(500).json({ success: false, message: er.message });
  }
};

export const userUppdate = async (req, res) => {
  try {
    const { lastName, firstName, email } = req.body;
    const user = await User.findById(req.user._id);
    if(!user) return res.status(404).json({message:"user not found !!"})
    if(email && email !== user.email){
        const existing = await user.findOne({email})
        if(existing) return res.status(404).json({message:"email all ready existe"})
        user.email = email
        user.firstName = firstName
        user.lastName = lastName
        await user.save()
        res.status(202).json({
            success:true,
            message : 'user uppdate',
            user :{
                id:user._id,
                firstName:user.firstName,
                lastName:user.lastName,
                email:user.email

             }
        })
    }
  } catch (er) {
    res.status(500).json({ success: false, message: er.message });
  }
};
