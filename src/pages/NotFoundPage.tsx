export default function NotFoundPage() {
  return (
    <div className="flex h-screen flex-col items-center justify-center text-center font-[system-ui]">
      <title>404: This page could not be found.</title>
      <div>
        <h1 className="mr-5 inline-block border-r border-black/30 pr-[23px] align-top text-2xl leading-[49px] font-medium">
          404
        </h1>
        <div className="inline-block">
          <h2 className="text-sm leading-[49px] font-normal">This page could not be found.</h2>
        </div>
      </div>
    </div>
  )
}
