

export default function ErrorMessage({children}: {children: React.ReactNode}) {
  return (
    <div className=" text-center bg-red-500 text-white font-bold uppercase p-3 text-sm">{children}</div>
  )
}
