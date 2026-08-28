import {
  useMemo,
  useState
} from 'react'

import {
  useNavigate
} from 'react-router-dom'

import {
  Boxes,
  ScanBarcode,
  UsersRound,
  UserRound,
  ShoppingCart,
  PackageCheck,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  Menu,
  Search,
  Bell,
  ChevronRight,
  Store,
  CircleDollarSign
} from 'lucide-react'

import {
  motion
} from 'motion/react'

import Sidebar from './Sidebar'

import {
  logout
} from '../services/authService'

import toast from 'react-hot-toast'
function Dashboard() {

  const navigate = useNavigate()

  const [
    sidebarOpen,
    setSidebarOpen
  ] = useState(false)


  const username = useMemo(
    () => getCurrentUsername(),
    []
  )


  /* =========================================================
     LOGOUT
     ========================================================= */
  const handleSettings = () => {

    navigate('/settings')
    }
  const handleLogout = () => {

  logout()

  toast.success(
    'Logged out successfully.'
  )

  navigate(
    '/',
    {
      replace: true
    }
  )
}



  /* =========================================================
     TEMPORARY DASHBOARD DATA
     ========================================================= */

  const stats = [

    {
      title: 'Products',
      value: '1,248',
      subtitle: 'Items in inventory',
      icon: Boxes,
      detail: '+24 this month'
    },

    {
      title: 'Today sales',
      value: '12,450 MAD',
      subtitle: 'Sales today',
      icon: CircleDollarSign,
      detail: '+8.4% vs yesterday'
    },

    {
      title: 'Employees',
      value: '32',
      subtitle: 'Active employees',
      icon: UsersRound,
      detail: '5 departments'
    },

    {
      title: 'Customers',
      value: '486',
      subtitle: 'Registered customers',
      icon: UserRound,
      detail: '+18 this week'
    }

  ]



  const modules = [

    {
      name: 'Inventory',

      description:
        'Manage products, stock levels and suppliers.',

      icon: Boxes,

      badge: 'Stock'
    },

    {
      name: 'Cashier',

      description:
        'Manage sales, checkout and payment operations.',

      icon: ScanBarcode,

      badge: 'POS'
    },

    {
      name: 'Human Resources',

      description:
        'Manage employees and internal organization.',

      icon: UsersRound,

      badge: 'HR'
    },

    {
      name: 'Customers',

      description:
        'Manage customer accounts and activity.',

      icon: UserRound,

      badge: 'CRM'
    }

  ]



  const activities = [

    {
      title: 'Inventory updated',

      description:
        'Product stock information was refreshed.',

      time: '10 min ago',

      icon: PackageCheck
    },

    {
      title: 'New sale registered',

      description:
        'A checkout transaction was completed.',

      time: '24 min ago',

      icon: ShoppingCart
    },

    {
      title: 'Low stock detected',

      description:
        'Some products require stock attention.',

      time: '1 hour ago',

      icon: AlertTriangle
    }

  ]



  return (

    <div
      className="
        min-h-[100dvh]

        bg-[#f6f7f5]

        text-slate-900
      "
    >


      {/* =====================================================
          SIDEBAR
          ===================================================== */}

      <Sidebar
        isOpen={sidebarOpen}

        onClose={() =>
            setSidebarOpen(false)
        }

        username={username}

        onLogout={handleLogout}

        onSettings={handleSettings}

        activePage="dashboard"

        onNavigate={
            path => navigate(path)
        }
        />



      {/* =====================================================
          MAIN APPLICATION AREA
          ===================================================== */}

      <div
        className="
          min-h-[100dvh]

          lg:pl-[260px]
        "
      >


        {/* ===================================================
            TOP NAVBAR
            =================================================== */}

        <header
          className="
            sticky
            top-0
            z-20

            flex
            h-[78px]

            items-center
            justify-between

            border-b
            border-slate-200/80

            bg-white/90

            px-4

            backdrop-blur-xl

            sm:px-6
            lg:px-8
          "
        >


          {/* LEFT */}

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            {/* MOBILE MENU */}

            <button
              type="button"

              onClick={() =>
                setSidebarOpen(true)
              }

              className="
                rounded-xl

                border
                border-slate-200

                p-2.5

                text-slate-600

                transition

                hover:bg-slate-50

                lg:hidden
              "
            >

              <Menu
                className="
                  h-5
                  w-5
                "
              />

            </button>


            <div>

              <h2
                className="
                  text-lg
                  font-bold

                  tracking-[-0.03em]

                  text-slate-950
                "
              >
                Dashboard
              </h2>


              <p
                className="
                  hidden

                  text-[11px]

                  text-slate-400

                  sm:block
                "
              >
                SuperMarket management overview
              </p>

            </div>

          </div>



          {/* RIGHT */}

          <div
            className="
              flex
              items-center

              gap-2
            "
          >


            {/* SEARCH */}

            <div
              className="
                relative

                hidden

                md:block
              "
            >

              <Search
                className="
                  pointer-events-none

                  absolute

                  left-3
                  top-1/2

                  h-4
                  w-4

                  -translate-y-1/2

                  text-slate-400
                "
              />


              <input
                type="text"

                placeholder="Search..."

                className="
                  h-10
                  w-[210px]

                  rounded-xl

                  border
                  border-slate-200

                  bg-slate-50

                  pl-9
                  pr-4

                  text-sm

                  outline-none

                  transition-all

                  placeholder:text-slate-400

                  focus:border-emerald-400
                  focus:bg-white

                  focus:ring-4
                  focus:ring-emerald-500/10
                "
              />

            </div>



            {/* NOTIFICATION */}

            <button
              type="button"

              className="
                relative

                flex
                h-10
                w-10

                items-center
                justify-center

                rounded-xl

                border
                border-slate-200

                bg-white

                text-slate-500

                transition

                hover:bg-slate-50
                hover:text-slate-900
              "
            >

              <Bell
                className="
                  h-[18px]
                  w-[18px]
                "
              />


              <span
                className="
                  absolute
                  right-[8px]
                  top-[8px]

                  h-2
                  w-2

                  rounded-full

                  border-2
                  border-white

                  bg-emerald-500
                "
              />

            </button>

          </div>

        </header>



        {/* ===================================================
            PAGE CONTENT
            =================================================== */}

        <main
          className="
            mx-auto

            max-w-[1500px]

            p-4

            sm:p-6
            lg:p-8
          "
        >


          {/* =================================================
              DASHBOARD INTRODUCTION
              ================================================= */}

          <motion.section

            initial={{
              opacity: 0,
              y: 10
            }}

            animate={{
              opacity: 1,
              y: 0
            }}

            transition={{
              duration: 0.35
            }}

            className="
              mb-7

              flex
              flex-col

              justify-between

              gap-5

              sm:flex-row
              sm:items-center
            "
          >

            <div>

              <p
                className="
                  mb-1

                  text-sm
                  font-medium

                  text-emerald-600
                "
              >
                Overview
              </p>


              <h3
                className="
                  text-2xl
                  font-bold

                  tracking-[-0.04em]

                  text-slate-950

                  sm:text-[28px]
                "
              >
                Hello, {username}
              </h3>


              <p
                className="
                  mt-2

                  text-sm

                  text-slate-500
                "
              >
                Here is an overview of your supermarket operations.
              </p>

            </div>



            {/* SYSTEM STATUS */}

            <div
              className="
                inline-flex
                w-fit

                items-center

                gap-2

                rounded-xl

                border
                border-emerald-100

                bg-emerald-50

                px-3
                py-2

                text-xs
                font-semibold

                text-emerald-700
              "
            >

              <span
                className="
                  h-2
                  w-2

                  rounded-full

                  bg-emerald-500
                "
              />

              System operational

            </div>

          </motion.section>



          {/* =================================================
              STATISTICS
              ================================================= */}

          <section
            className="
              grid

              grid-cols-1

              gap-4

              sm:grid-cols-2

              xl:grid-cols-4
            "
          >

            {
              stats.map(
                (
                  stat,
                  index
                ) => (

                  <StatCard
                    key={stat.title}

                    stat={stat}

                    index={index}
                  />

                )
              )
            }

          </section>



          {/* =================================================
              MODULES + ACTIVITY
              ================================================= */}

          <section
            className="
              mt-7

              grid

              gap-6

              xl:grid-cols-[1.55fr_0.75fr]
            "
          >


            {/* MANAGEMENT MODULES */}

            <div
              className="
                rounded-2xl

                border
                border-slate-200/80

                bg-white

                p-5

                shadow-sm

                sm:p-6
              "
            >

              <div
                className="
                  mb-5

                  flex
                  items-center
                  justify-between
                "
              >

                <div>

                  <h3
                    className="
                      text-[16px]
                      font-bold

                      text-slate-900
                    "
                  >
                    Management modules
                  </h3>


                  <p
                    className="
                      mt-1

                      text-xs

                      text-slate-400
                    "
                  >
                    Access supermarket operations
                  </p>

                </div>


                <Store
                  className="
                    h-5
                    w-5

                    text-slate-300
                  "
                />

              </div>



              <div
                className="
                  grid

                  gap-4

                  md:grid-cols-2
                "
              >

                {
                  modules.map(
                    (
                      module,
                      index
                    ) => (

                      <ModuleCard
                        key={module.name}

                        module={module}

                        index={index}
                      />

                    )
                  )
                }

              </div>

            </div>



            {/* RECENT ACTIVITY */}

            <div
              className="
                rounded-2xl

                border
                border-slate-200/80

                bg-white

                p-5

                shadow-sm

                sm:p-6
              "
            >

              <div
                className="
                  mb-6
                "
              >

                <h3
                  className="
                    text-[16px]
                    font-bold

                    text-slate-900
                  "
                >
                  Recent activity
                </h3>


                <p
                  className="
                    mt-1

                    text-xs

                    text-slate-400
                  "
                >
                  Latest platform events
                </p>

              </div>


              {
                activities.map(
                  (
                    activity,
                    index
                  ) => (

                    <ActivityItem
                      key={activity.title}

                      activity={activity}

                      last={
                        index ===
                        activities.length - 1
                      }
                    />

                  )
                )
              }


              <button
                type="button"

                className="
                  mt-5

                  flex
                  h-10
                  w-full

                  items-center
                  justify-center

                  gap-2

                  rounded-xl

                  border
                  border-slate-200

                  text-xs
                  font-semibold

                  text-slate-600

                  transition

                  hover:bg-slate-50
                "
              >

                View all activity

                <ChevronRight
                  className="
                    h-4
                    w-4
                  "
                />

              </button>

            </div>

          </section>



          {/* =================================================
              LOWER SECTION
              ================================================= */}

          <section
            className="
              mt-7

              grid

              gap-6

              lg:grid-cols-[1.3fr_0.7fr]
            "
          >


            {/* PERFORMANCE */}

            <div
              className="
                rounded-2xl

                border
                border-slate-200/80

                bg-white

                p-6

                shadow-sm
              "
            >

              <div
                className="
                  flex
                  items-start
                  justify-between
                "
              >

                <div>

                  <p
                    className="
                      text-xs
                      font-semibold

                      text-slate-400
                    "
                  >
                    TODAY
                  </p>


                  <h3
                    className="
                      mt-1

                      text-lg
                      font-bold

                      text-slate-900
                    "
                  >
                    Store performance
                  </h3>

                </div>


                <div
                  className="
                    flex
                    h-10
                    w-10

                    items-center
                    justify-center

                    rounded-xl

                    bg-emerald-50

                    text-emerald-600
                  "
                >

                  <TrendingUp
                    className="
                      h-5
                      w-5
                    "
                  />

                </div>

              </div>



              <div
                className="
                  mt-7

                  grid

                  gap-4

                  sm:grid-cols-3
                "
              >

                <PerformanceValue
                  label="Transactions"
                  value="326"
                />


                <PerformanceValue
                  label="Average basket"
                  value="38.20 MAD"
                />


                <PerformanceValue
                  label="Sales growth"
                  value="+8.4%"
                />

              </div>

            </div>



            {/* QUICK ACCESS */}

            <div
              className="
                rounded-2xl

                bg-slate-950

                p-6

                text-white

                shadow-lg
                shadow-slate-900/10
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

                  bg-white/10
                "
              >

                <ShoppingCart
                  className="
                    h-5
                    w-5
                  "
                />

              </div>


              <h3
                className="
                  mt-5

                  text-lg
                  font-bold
                "
              >
                Quick access
              </h3>


              <p
                className="
                  mt-2

                  text-sm
                  leading-6

                  text-slate-400
                "
              >
                Access frequently used supermarket operations.
              </p>


              <button
                type="button"

                className="
                  group

                  mt-6

                  flex
                  items-center

                  gap-2

                  text-sm
                  font-semibold

                  text-emerald-300
                "
              >

                Open cashier

                <ArrowUpRight
                  className="
                    h-4
                    w-4

                    transition-transform

                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                />

              </button>

            </div>

          </section>

        </main>

      </div>

    </div>
  )
}



/* =========================================================
   STAT CARD
   ========================================================= */

function StatCard({
  stat,
  index
}) {

  const Icon = stat.icon


  return (

    <motion.div

      initial={{
        opacity: 0,
        y: 12
      }}

      animate={{
        opacity: 1,
        y: 0
      }}

      transition={{
        duration: 0.35,
        delay: index * 0.06
      }}

      className="
        rounded-2xl

        border
        border-slate-200/80

        bg-white

        p-5

        shadow-sm

        transition-all

        hover:-translate-y-0.5
        hover:shadow-md
      "
    >

      <div
        className="
          mb-5

          flex
          items-start
          justify-between
        "
      >

        <div>

          <p
            className="
              text-[12px]
              font-medium

              text-slate-400
            "
          >
            {stat.title}
          </p>


          <h3
            className="
              mt-2

              text-[24px]
              font-bold

              tracking-[-0.04em]

              text-slate-950
            "
          >
            {stat.value}
          </h3>

        </div>


        <div
          className="
            flex
            h-10
            w-10

            items-center
            justify-center

            rounded-xl

            bg-emerald-50

            text-emerald-600
          "
        >

          <Icon
            className="
              h-5
              w-5
            "
          />

        </div>

      </div>


      <p
        className="
          text-xs
          text-slate-400
        "
      >
        {stat.subtitle}
      </p>


      <p
        className="
          mt-2

          text-[11px]
          font-semibold

          text-emerald-600
        "
      >
        {stat.detail}
      </p>

    </motion.div>

  )
}



/* =========================================================
   MODULE CARD
   ========================================================= */

function ModuleCard({
  module,
  index
}) {

  const Icon = module.icon


  return (

    <motion.button

      type="button"

      initial={{
        opacity: 0,
        y: 8
      }}

      animate={{
        opacity: 1,
        y: 0
      }}

      transition={{
        duration: 0.3,
        delay: index * 0.05
      }}

      className="
        group

        flex
        items-center

        gap-4

        rounded-2xl

        border
        border-slate-200

        bg-white

        p-4

        text-left

        transition-all

        hover:border-emerald-200
        hover:bg-emerald-50/40
      "
    >

      <div
        className="
          flex
          h-11
          w-11

          shrink-0

          items-center
          justify-center

          rounded-xl

          bg-slate-100

          text-slate-600

          transition

          group-hover:bg-emerald-100
          group-hover:text-emerald-700
        "
      >

        <Icon
          className="
            h-5
            w-5
          "
        />

      </div>


      <div
        className="
          min-w-0
          flex-1
        "
      >

        <div
          className="
            flex
            items-center
            gap-2
          "
        >

          <h4
            className="
              text-sm
              font-bold

              text-slate-900
            "
          >
            {module.name}
          </h4>


          <span
            className="
              rounded-md

              bg-slate-100

              px-1.5
              py-0.5

              text-[9px]
              font-bold

              text-slate-400
            "
          >
            {module.badge}
          </span>

        </div>


        <p
          className="
            mt-1

            text-xs
            leading-5

            text-slate-400
          "
        >
          {module.description}
        </p>

      </div>


      <ChevronRight
        className="
          h-4
          w-4

          text-slate-300

          transition

          group-hover:translate-x-0.5
          group-hover:text-emerald-500
        "
      />

    </motion.button>

  )
}



/* =========================================================
   ACTIVITY
   ========================================================= */

function ActivityItem({
  activity,
  last
}) {

  const Icon = activity.icon


  return (

    <div
      className={`
        flex

        gap-3

        ${
          last
            ? ''
            : 'mb-5'
        }
      `}
    >

      <div
        className="
          flex
          h-9
          w-9

          shrink-0

          items-center
          justify-center

          rounded-xl

          bg-slate-100

          text-slate-500
        "
      >

        <Icon
          className="
            h-4
            w-4
          "
        />

      </div>


      <div>

        <h4
          className="
            text-xs
            font-semibold

            text-slate-800
          "
        >
          {activity.title}
        </h4>


        <p
          className="
            mt-1

            text-[11px]
            leading-4

            text-slate-400
          "
        >
          {activity.description}
        </p>


        <p
          className="
            mt-1

            text-[10px]

            text-slate-300
          "
        >
          {activity.time}
        </p>

      </div>

    </div>

  )
}



/* =========================================================
   PERFORMANCE
   ========================================================= */

function PerformanceValue({
  label,
  value
}) {

  return (

    <div
      className="
        rounded-xl

        bg-slate-50

        p-4
      "
    >

      <p
        className="
          text-[11px]
          font-medium

          text-slate-400
        "
      >
        {label}
      </p>


      <p
        className="
          mt-2

          text-lg
          font-bold

          text-slate-900
        "
      >
        {value}
      </p>

    </div>

  )
}



/* =========================================================
   GET USER FROM JWT
   ========================================================= */

function getCurrentUsername() {

  try {

    const token =
      localStorage.getItem('token')


    if (!token) {
      return 'User'
    }


    const payload =
      token.split('.')[1]


    if (!payload) {
      return 'User'
    }


    const normalizedPayload =
      payload
        .replace(/-/g, '+')
        .replace(/_/g, '/')


    const decodedPayload =
      decodeURIComponent(

        window
          .atob(normalizedPayload)

          .split('')

          .map(
            character =>

              '%' +

              (
                '00' +

                character
                  .charCodeAt(0)
                  .toString(16)

              ).slice(-2)
          )

          .join('')
      )


    const data =
      JSON.parse(decodedPayload)


    return (
      data.sub ||
      data.username ||
      'User'
    )

  } catch {

    return 'User'
  }
}


export default Dashboard