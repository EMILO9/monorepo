import mongoose, { Schema, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
    {
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true, select: false },
        role: { type: Schema.Types.ObjectId, ref: "Role", required: true },
    },
    { timestamps: true },
);

export type UserFields = InferSchemaType<typeof userSchema>;

export const User = mongoose.model("User", userSchema);
