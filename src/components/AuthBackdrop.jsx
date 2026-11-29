function AuthBackdrop({ children }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-b from-white via-page to-white px-4 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 size-80 rounded-full bg-brand-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-brand-500/15 blur-3xl"
      />
      <div className="relative w-full max-w-md">{children}</div>
    </div>
  )
}

export default AuthBackdrop