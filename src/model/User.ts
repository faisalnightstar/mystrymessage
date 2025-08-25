import mongoose, { Schema , Document} from "mongoose";

export interface Message extends Document {
    content: string;
    createdAt: Date;
}

const messageSchema: Schema<Message> = new Schema({
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

export interface User extends Document {
    username: string;
    email: string;
    password: string;
    verifyCode: string;
    verifyExpiry: Date;
    isVerify: boolean;
    isAcceptingMessage: boolean;
    messages: Message[];
}

const UserSchema: Schema<User> = new Schema({
    username: { 
            type: String,
            required: [true, "Username is required."],
            trim: true,
            unique:true
         },
    email: { 
            type: String,
            required: [true, "Email is required."],
            unique:true,
            match: [/[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g, "Please use valid email address."],
        },
        password: {
            type: String,
            required: [true, "Password is required."],
        },
        verifyCode: {
            type: String,
            required: [true, "OTP is required."],
        },
        verifyExpiry: {
            type: Date,
            required: [true, "Verify code expiry is required."],
        },
        isVerify: {
            type: Boolean,
            default: false
        },
        isAcceptingMessage: {
            type: Boolean,
            default: true
        },
        messages: [messageSchema]
});

const UserModel = mongoose.models.User as mongoose.Model<User> || mongoose.model<User>("User", UserSchema)

export default UserModel