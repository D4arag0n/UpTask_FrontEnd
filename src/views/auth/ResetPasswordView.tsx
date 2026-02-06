import NewPasswordForm from "@/components/Auth/NewPasswordForm"
import NewPasswordToken from "@/components/Auth/NewPasswordToken"
import type { ConfirmTokenType } from "@/types/index"
import { useState } from "react"


export default function ResetPasswordView() {
  const [token, setToken] = useState<ConfirmTokenType['token']>('')

  const [isValidToken, setIsValidToken] = useState(false)

  return (
    <>
      <h1 className="text-5xl font-black text-white">Reestablecer Password</h1>
      <p className="text-2xl font-light text-white mt-5">
        Ingresa el código envíado{''}
        <span className=" text-fuchsia-500 font-bold"> por email</span>
      </p>

      {!isValidToken ? 
        <NewPasswordToken 
          token={token} 
          setToken={setToken}
          setIsValidToken={setIsValidToken}
        /> : 
        <NewPasswordForm token={token}/>}
    </>
  )
}
