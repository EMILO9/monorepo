// import { Role } from "../models/role.ts";
// 
// const defaultRoles = [
//     {
//         key: "administrator",
//         name: "Administrator",
//         capabilities: ["*"],
//         isSystem: true,
//         isDefault: false,
//     },
//     {
//         key: "user",
//         name: "User",
//         capabilities: [],
//         isSystem: true,
//         isDefault: true,
//     },
// ] as const;
// 
// export async function seedRoles() {
//     for (const role of defaultRoles) {
//         await Role.updateOne(
//             { key: role.key },
//             {
//                 $set: {
//                     key: role.key,
//                     name: role.name,
//                     capabilities: [...role.capabilities],
//                     isSystem: role.isSystem,
//                 },
//                 $setOnInsert: {
//                     isDefault: role.isDefault,
//                 },
//             },
//             { upsert: true },
//         );
//     }
// }
