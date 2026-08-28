import { useState } from 'react'

import {
  Store,
  LayoutDashboard,
  Boxes,
  ScanBarcode,
  UsersRound,
  UserRound,
  ShieldCheck,
  LogOut,
  Settings,
  ChevronUp,
  ChevronDown,
  X
} from 'lucide-react'


function Sidebar({
  isOpen,
  onClose,
  username,
  onLogout,
  onSettings,
  onNavigate,
  activePage
}) {

  const [accountMenuOpen, setAccountMenuOpen] = useState(false)


  return (

    <>

      {/* =====================================================
          MOBILE OVERLAY
          ===================================================== */}

      {
        isOpen && (

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}

            className="
              fixed
              inset-0
              z-30
              bg-slate-950/30
              backdrop-blur-[2px]
              lg:hidden
            "
          />

        )
      }



      {/* =====================================================
          SIDEBAR
          ===================================================== */}

      <aside
        className={`
          fixed
          inset-y-0
          left-0
          z-40

          flex
          w-[260px]
          flex-col

          border-r
          border-slate-200

          bg-white

          transition-transform
          duration-300

          lg:translate-x-0

          ${
            isOpen
              ? 'translate-x-0'
              : '-translate-x-full'
          }
        `}
      >


        {/* ===================================================
            BRAND
            =================================================== */}

        <div
          className="
            flex
            h-[78px]

            items-center
            justify-between

            border-b
            border-slate-100

            px-6
          "
        >

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <div
              className="
                flex
                h-10
                w-10

                items-center
                justify-center

                rounded-xl

                bg-emerald-600

                text-white

                shadow-sm
                shadow-emerald-600/20
              "
            >

              <Store
                className="
                  h-5
                  w-5
                "
              />

            </div>


            <div>

              <h1
                className="
                  text-[16px]
                  font-bold

                  tracking-[-0.03em]

                  text-slate-950
                "
              >
                SuperMarket
              </h1>


              <p
                className="
                  text-[10px]
                  text-slate-400
                "
              >
                Management Platform
              </p>

            </div>

          </div>



          {/* MOBILE CLOSE */}

          <button
            type="button"

            onClick={onClose}

            className="
              rounded-lg
              p-2

              text-slate-400

              transition

              hover:bg-slate-100
              hover:text-slate-700

              lg:hidden
            "
          >

            <X
              className="
                h-5
                w-5
              "
            />

          </button>

        </div>



        {/* ===================================================
            NAVIGATION
            =================================================== */}

        <nav
          className="
            flex-1
            overflow-y-auto

            px-4
            py-6
          "
        >

          <p
            className="
              mb-3
              px-3

              text-[10px]
              font-bold

              tracking-[0.15em]

              text-slate-400
            "
          >
            WORKSPACE
          </p>


          <SidebarItem
            icon={LayoutDashboard}
            label="Dashboard"

            active={
                activePage === 'dashboard'
            }

            onClick={() => {

                onNavigate?.(
                '/dashboard'
                )

                onClose?.()
            }}
            />


          <SidebarItem
            icon={Boxes}
            label="Inventory"
          />


          <SidebarItem
            icon={ScanBarcode}
            label="Cashier"

            active={
                activePage === 'cashier'
            }

            onClick={() => {

                onNavigate?.(
                '/cashier'
                )

                onClose?.()
            }}
            />


          <SidebarItem
            icon={UsersRound}
            label="Human Resources"
          />


          <SidebarItem
            icon={UserRound}
            label="Customers"
          />



          <div
            className="
              my-6
              h-px
              bg-slate-100
            "
          />


          <p
            className="
              mb-3
              px-3

              text-[10px]
              font-bold

              tracking-[0.15em]

              text-slate-400
            "
          >
            SYSTEM
          </p>


          <SidebarItem
            icon={ShieldCheck}
            label="Access & Security"
          />

        </nav>



        {/* ===================================================
            USER ACCOUNT
            =================================================== */}

        <div
          className="
            relative

            border-t
            border-slate-100

            p-4
          "
        >


          {/* =================================================
              ACCOUNT MENU
              ================================================= */}

          {
            accountMenuOpen && (

              <div
                className="
                  absolute
                  bottom-[82px]
                  left-4
                  right-4

                  overflow-hidden

                  rounded-xl

                  border
                  border-slate-200

                  bg-white

                  p-1.5

                  shadow-[0_12px_35px_rgba(15,23,42,0.12)]
                "
              >


                {/* PARAMETERS */}

                <button
                  type="button"

                  onClick={() => {

                    setAccountMenuOpen(false)

                    if (onSettings) {
                      onSettings()
                    }
                  }}

                  className="
                    flex
                    h-11
                    w-full

                    items-center

                    gap-3

                    rounded-lg

                    px-3

                    text-left

                    text-sm
                    font-medium

                    text-slate-600

                    transition

                    hover:bg-slate-50
                    hover:text-slate-950
                  "
                >

                  <Settings
                    className="
                      h-[18px]
                      w-[18px]
                    "
                  />

                  <span>
                    Parameters
                  </span>

                </button>



                {/* SEPARATOR */}

                <div
                  className="
                    my-1
                    h-px
                    bg-slate-100
                  "
                />



                {/* LOGOUT */}

                <button
                  type="button"

                  onClick={() => {

                    setAccountMenuOpen(false)

                    onLogout()
                  }}

                  className="
                    flex
                    h-11
                    w-full

                    items-center

                    gap-3

                    rounded-lg

                    px-3

                    text-left

                    text-sm
                    font-medium

                    text-slate-600

                    transition

                    hover:bg-red-50
                    hover:text-red-600
                  "
                >

                  <LogOut
                    className="
                      h-[18px]
                      w-[18px]
                    "
                  />

                  <span>
                    Log out
                  </span>

                </button>

              </div>

            )
          }



          {/* =================================================
              USER BUTTON
              ================================================= */}

          <button
            type="button"

            onClick={() =>
              setAccountMenuOpen(
                current => !current
              )
            }

            className={`
              flex
              w-full

              items-center

              gap-3

              rounded-xl

              p-3

              text-left

              transition-all

              ${
                accountMenuOpen

                  ? `
                    bg-emerald-50
                    ring-1
                    ring-emerald-100
                  `

                  : `
                    bg-slate-50

                    hover:bg-slate-100
                  `
              }
            `}
          >


            {/* AVATAR */}

            <div
              className="
                flex
                h-9
                w-9

                shrink-0

                items-center
                justify-center

                rounded-full

                bg-emerald-100

                text-sm
                font-bold

                text-emerald-700
              "
            >

              {
                username
                  ?.charAt(0)
                  .toUpperCase() || 'U'
              }

            </div>



            {/* USER INFORMATION */}

            <div
              className="
                min-w-0
                flex-1
              "
            >

              <p
                className="
                  truncate

                  text-sm
                  font-semibold

                  text-slate-800
                "
              >
                {username}
              </p>


              <p
                className="
                  text-[11px]
                  text-slate-400
                "
              >
                Authenticated user
              </p>

            </div>



            {/* ARROW */}

            {
              accountMenuOpen

                ? (

                  <ChevronUp
                    className="
                      h-4
                      w-4

                      shrink-0

                      text-slate-400
                    "
                  />

                )

                : (

                  <ChevronDown
                    className="
                      h-4
                      w-4

                      shrink-0

                      text-slate-400
                    "
                  />

                )
            }

          </button>

        </div>

      </aside>

    </>
  )
}



/* =========================================================
   SIDEBAR ITEM
   ========================================================= */

function SidebarItem({
  icon: Icon,
  label,
  active = false,
  onClick
}) {

  return (

    <button
      type="button"

      onClick={onClick}

      className={`
        mb-1

        flex
        h-11
        w-full

        items-center

        gap-3

        rounded-xl

        px-3

        text-left

        text-sm
        font-medium

        transition-all

        ${
          active

            ? `
              bg-emerald-50
              text-emerald-700
            `

            : `
              text-slate-500

              hover:bg-slate-50
              hover:text-slate-900
            `
        }
      `}
    >

      <Icon
        className="
          h-[18px]
          w-[18px]
        "
      />


      <span
        className="
          flex-1
        "
      >
        {label}
      </span>


      {
        active && (

          <span
            className="
              h-1.5
              w-1.5

              rounded-full

              bg-emerald-500
            "
          />

        )
      }

    </button>

  )
}


export default Sidebar