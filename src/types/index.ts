import { z } from 'zod'

/** Login & User  Este es para los datos de Formulario de registro y login*/

export const AuthSchema = z.object({
    name: z.string(),
    email: z.string(),
    current_password: z.string(),
    password: z.string(),
    password_confirmation: z.string(),
    token: z.string()
})

export type AuthType = z.infer<typeof AuthSchema>
//Este type sería para el formulario de Login
export type LoginFormDataType = Pick<AuthType, 'email' | 'password'>
//Type para el formulario de registro
export type RegisterFormDataType = Pick<AuthType, 'name' | 'email' | 'password' | 'password_confirmation'>
//Definimos un type para el token y lo usamos en ConfirmAccountView
export type ConfirmTokenType = Pick<AuthType, "token">
//Definimos el type para recibir el email en el componente RequestNewCodeView
export type RequestConfirmationCodeFormType = Pick<AuthType, "email">
//Definimos el type para recibir el email de ForgotPasswordView
export type ForgotPasswordFormType = Pick<AuthType, "email">
//Definimos el type para el formulario de cambiar password del Profile
export type UpdateCurrentUserPasswordFormType = Pick<AuthType, "current_password" | "password" | "password_confirmation">
//Definimos el type para recibir el password y la confirmacion en NewPasswordForm
export type NewPasswordFormType = Pick<AuthType, "password" | "password_confirmation">
//Definimos el type para recibir el password del formulario que verifica que el password sea correcto antes de eliminar un poryecto
export type CheckPasswordFormType = Pick<AuthType, "password">

/** Users */
export const UserSchema = AuthSchema.pick({
    name: true,
    email: true
}).extend({
    _id: z.string()
})

export type UserType = z.infer<typeof UserSchema>
export type UserProfileFormType = Pick<UserType, 'email' | 'name'>

/** Notes */
export const NoteSchema = z.object({
    _id: z.string(),
    content: z.string(),
    createdBy: UserSchema,
    task: z.string(),
    createdAt: z.string()
})

export type NoteType = z.infer<typeof NoteSchema>
export type NoteFormDataType = Pick<NoteType, 'content'>

/**Task */
export const taskStatusSchema = z.enum(["pending", "onHold", "inProgress", "underReview", "completed"])
export const taskSchema = z.object({
    _id: z.string(),
    name: z.string(),
    description: z.string(),
    project: z.string(),
    status: taskStatusSchema,
    completedBy: z.array(z.object(
        {
            _id: z.string(),
            user: UserSchema,
            status: taskStatusSchema
        }
    )),
    //UserSchema.or(z.null()), //en este caso se le agrega esta condicion ya que cuando la tarea tiene un status
    //de 'pending', la columna de completedBy en la BD pasa a ser null (Esto se habia definido previamente, pero se cambio para 
    //Guardar un historial de movimientos en el estatus)
    notes: z.array(NoteSchema.extend({
        createdBy: UserSchema
    })),
    createdAt: z.string(),
    updatedAt: z.string()
})
//este Schema es uno intermedio para poder usarlo en el schema projectSchema
export const taskProjectSchema = taskSchema.pick({
    _id: true,
    name: true,
    description: true,
    status: true
})
//Creamos el type
export type TaskType = z.infer<typeof taskSchema>
export type TaskFormDataType = Pick<TaskType, 'name' | 'description'>
export type TaskStatusType = z.infer<typeof taskStatusSchema>
export type TaskProjectType = z.infer<typeof taskProjectSchema>

/** Projects */
export const projectSchema = z.object({
    _id: z.string(),
    projectName: z.string(),
    clientName: z.string(),
    description: z.string(),
    manager: z.string(),
    tasks: z.array(taskProjectSchema),
    team: z.array(z.string())
})

export const dashboardProjectEschema = z.array(
    projectSchema.pick({
        _id: true,  
        projectName: true,
        clientName: true,
        description: true,
        manager: true
    })
)

export const editProjectSchema = projectSchema.pick({
    projectName: true,
    clientName: true,
    description: true,
})

export type ProjectType = z.infer<typeof projectSchema>
export type ProjectFormDataType = Pick<ProjectType, 'clientName' | 'projectName' | 'description'>

/** Team */
const TeamMemberSchema = UserSchema.pick({ //Aqui le decimos que este Schema va a usar algunas propiedades de UserSchema
    name: true,
    email: true,
    _id: true
})

export const TeamMembersSchema = z.array(TeamMemberSchema)
export type TeamMemberType = z.infer<typeof TeamMemberSchema>
export type TeamMemberFormType = Pick<TeamMemberType, 'email'>