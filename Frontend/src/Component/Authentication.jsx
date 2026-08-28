import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  Store,
  User,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  AlertCircle,
  ShieldCheck
} from 'lucide-react'

import {
  motion,
  AnimatePresence
} from 'motion/react'

import toast from 'react-hot-toast'

import {
  login
} from '../services/authService'


function Authentication() {

  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)


  const clearError = () => {

    if (error) {
      setError('')
    }
  }


  const handleSubmit = async (event) => {

    event.preventDefault()

    setError('')


    if (!username.trim()) {

      setError('Please enter your username.')

      return
    }


    if (!password) {

      setError('Please enter your password.')

      return
    }


    setLoading(true)


    try {

      await login(
        username.trim(),
        password
      )


      toast.success(
        `Welcome ${username.trim()}!`
      )


      navigate(
        '/dashboard',
        {
          replace: true
        }
      )

    } catch (err) {

      const message =
        err?.message ||
        'Unable to sign in. Please try again.'


      setError(message)

      toast.error(message)

    } finally {

      setLoading(false)
    }
  }


  return (

    <main
      className="
        relative
        flex
        min-h-[100dvh]
        items-center
        justify-center
        overflow-hidden
        bg-[#f7f8f6]
        px-4
        py-10
      "
    >




      {/* BACKGROUND */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
        "
      >

        <div
          className="
            absolute
            left-[-180px]
            top-[-180px]
            h-[420px]
            w-[420px]
            rounded-full
            bg-emerald-100/60
            blur-[120px]
          "
        />

        <div
          className="
            absolute
            bottom-[-200px]
            right-[-160px]
            h-[450px]
            w-[450px]
            rounded-full
            bg-slate-200/60
            blur-[130px]
          "
        />

      </div>



      {/* AUTHENTICATION CARD */}

      <motion.section

        initial={{
          opacity: 0,
          y: 20,
          scale: 0.98
        }}

        animate={{
          opacity: 1,
          y: 0,
          scale: 1
        }}

        transition={{
          duration: 0.45,
          ease: [0.16, 1, 0.3, 1]
        }}

        className="
          relative
          z-10

          w-full
          max-w-[440px]

          rounded-[24px]

          border
          border-slate-200/80

          bg-white

          px-8
          py-9

          shadow-[0_24px_70px_rgba(15,23,42,0.08)]

          sm:px-10
          sm:py-10
        "
      >


        {/* BRAND */}

        <motion.div

          initial={{
            opacity: 0,
            x: -8
          }}

          animate={{
            opacity: 1,
            x: 0
          }}

          transition={{
            delay: 0.1,
            duration: 0.35
          }}

          className="
            flex
            items-center
            gap-3
          "
        >

          {/* NEW LOGO */}

          <div
            className="
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center

              rounded-xl

              bg-emerald-600

              text-white

              shadow-md
              shadow-emerald-600/20
            "
          >

            <Store
              className="
                h-5
                w-5
              "
              strokeWidth={2}
            />

          </div>


          {/* BRAND NAME */}

          <div>

            <h1
              className="
                text-[20px]
                font-bold
                tracking-[-0.03em]
                text-slate-950
              "
            >
              SuperMarket
            </h1>


            <p
              className="
                mt-[2px]
                text-[12px]
                text-slate-400
              "
            >
              Management Platform
            </p>

          </div>

        </motion.div>



        {/* DIVIDER */}

        <div
          className="
            my-7
            h-px
            w-full
            bg-slate-100
          "
        />



        {/* SIMPLE TEXT — NO WELCOME BACK */}

        <p
          className="
            mb-7
            text-sm
            leading-6
            text-slate-500
          "
        >
          Sign in to access your management workspace.
        </p>



        {/* ERROR */}

        <AnimatePresence>

          {
            error && (

              <motion.div

                initial={{
                  opacity: 0,
                  y: -6
                }}

                animate={{
                  opacity: 1,
                  y: 0
                }}

                exit={{
                  opacity: 0,
                  y: -6
                }}

                className="
                  mb-5

                  flex
                  items-start
                  gap-3

                  rounded-xl

                  border
                  border-red-100

                  bg-red-50

                  px-4
                  py-3

                  text-sm
                  text-red-700
                "
              >

                <AlertCircle
                  className="
                    mt-0.5
                    h-5
                    w-5
                    shrink-0
                    text-red-500
                  "
                />


                <span>
                  {error}
                </span>

              </motion.div>
            )
          }

        </AnimatePresence>



        {/* FORM */}

        <form
          onSubmit={handleSubmit}

          className="
            space-y-5
          "
        >


          {/* USERNAME */}

          <div>

            <label
              htmlFor="username"

              className="
                mb-2
                block

                text-[13px]
                font-semibold

                text-slate-700
              "
            >
              Username
            </label>


            <div
              className="
                group
                relative
              "
            >

              <User
                className="
                  pointer-events-none

                  absolute
                  left-4
                  top-1/2

                  h-[18px]
                  w-[18px]

                  -translate-y-1/2

                  text-slate-400

                  transition-colors

                  group-focus-within:text-emerald-600
                "
              />


              <input
                id="username"
                type="text"

                required
                autoFocus
                autoComplete="username"

                disabled={loading}

                value={username}

                onChange={(event) => {

                  setUsername(
                    event.target.value
                  )

                  clearError()
                }}

                placeholder="Enter your username"

                className={inputClass}
              />

            </div>

          </div>



          {/* PASSWORD */}

          <div>

            <label
              htmlFor="password"

              className="
                mb-2
                block

                text-[13px]
                font-semibold

                text-slate-700
              "
            >
              Password
            </label>


            <div
              className="
                group
                relative
              "
            >

              <LockKeyhole
                className="
                  pointer-events-none

                  absolute
                  left-4
                  top-1/2

                  h-[18px]
                  w-[18px]

                  -translate-y-1/2

                  text-slate-400

                  transition-colors

                  group-focus-within:text-emerald-600
                "
              />


              <input
                id="password"

                type={
                  showPassword
                    ? 'text'
                    : 'password'
                }

                required

                autoComplete="current-password"

                disabled={loading}

                value={password}

                onChange={(event) => {

                  setPassword(
                    event.target.value
                  )

                  clearError()
                }}

                placeholder="Enter your password"

                className={inputClass}
              />


              <button
                type="button"

                disabled={loading}

                onClick={() =>
                  setShowPassword(
                    current => !current
                  )
                }

                className="
                  absolute

                  right-3
                  top-1/2

                  -translate-y-1/2

                  rounded-lg

                  p-2

                  text-slate-400

                  transition

                  hover:bg-slate-100
                  hover:text-slate-700

                  disabled:cursor-not-allowed
                "
              >

                {
                  showPassword

                    ? (
                      <EyeOff
                        className="
                          h-[18px]
                          w-[18px]
                        "
                      />
                    )

                    : (
                      <Eye
                        className="
                          h-[18px]
                          w-[18px]
                        "
                      />
                    )
                }

              </button>

            </div>

          </div>



          {/* LOGIN BUTTON */}

          <motion.button
            type="submit"

            disabled={loading}

            whileHover={
              !loading
                ? {
                    y: -1
                  }
                : {}
            }

            whileTap={
              !loading
                ? {
                    scale: 0.99
                  }
                : {}
            }

            className="
              group

              flex
              h-[52px]
              w-full

              items-center
              justify-center

              gap-2

              rounded-xl

              bg-slate-950

              px-5

              text-sm
              font-semibold

              text-white

              shadow-lg
              shadow-slate-950/10

              transition-all

              hover:bg-emerald-600

              hover:shadow-emerald-600/15

              disabled:cursor-not-allowed
              disabled:bg-slate-300
              disabled:shadow-none
            "
          >

            {
              loading

                ? (
                  <>

                    <Loader2
                      className="
                        h-5
                        w-5
                        animate-spin
                      "
                    />

                    Signing in...

                  </>
                )

                : (
                  <>

                    Sign in

                    <ArrowRight
                      className="
                        h-4
                        w-4

                        transition-transform

                        group-hover:translate-x-1
                      "
                    />

                  </>
                )
            }

          </motion.button>

        </form>



        {/* SECURITY */}

        <div
          className="
            mt-7

            flex
            items-center
            justify-center

            gap-2

            text-[11px]
            font-medium

            text-slate-400
          "
        >

          <ShieldCheck
            className="
              h-4
              w-4
            "
          />

          Secure authentication

        </div>

      </motion.section>



      {/* FOOTER */}

      <p
        className="
          absolute
          bottom-5
          z-10

          text-[11px]

          text-slate-400
        "
      >
        © 2026 SuperMarket Management Platform
      </p>

    </main>
  )
}


const inputClass = `
  h-[52px]
  w-full

  rounded-xl

  border
  border-slate-200

  bg-white

  pl-11
  pr-12

  text-sm
  font-medium

  text-slate-900

  outline-none

  transition-all

  placeholder:font-normal
  placeholder:text-slate-400

  hover:border-slate-300

  focus:border-emerald-500

  focus:ring-4
  focus:ring-emerald-500/10

  disabled:cursor-not-allowed
  disabled:bg-slate-50
`


export default Authentication