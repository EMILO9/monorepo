import mongoose, { Schema, type InferSchemaType } from "mongoose";

const roleSchema = new Schema(
    {
        key: { type: String, required: true, unique: true },
        name: { type: String, required: true, unique: true },
        capabilities: { type: [String], default: [] },
        isDefault: { type: Boolean, required: true, default: false },
        isSystem: { type: Boolean, required: true, default: false },
    },
    { timestamps: true },
);

export type RoleFields = InferSchemaType<typeof roleSchema>;

export const Role = mongoose.model("Role", roleSchema);
