import {
  useEffect,
  useMemo,
  useState
} from 'react'

import {
  useNavigate
} from 'react-router-dom'

import {
  Plus,
  Search,
  ShoppingCart,
  ReceiptText,
  PackageCheck,
  XCircle,
  RefreshCw,
  X,
  Store,
  UserRound,
  ChevronRight,
  Loader2
} from 'lucide-react'

import {
  motion,
  AnimatePresence
} from 'motion/react'

import toast from 'react-hot-toast'

import Sidebar from './Sidebar'

import {
  logout
} from '../services/authService'

import {
  getOrders,
  createOrder,
  cancelOrder
} from '../services/cashierService'


function Cashier() {

  const navigate =
    useNavigate()


  /* =========================================================
     SIDEBAR
     ========================================================= */

  const [
    sidebarOpen,
    setSidebarOpen
  ] = useState(false)


  /* =========================================================
     ORDERS
     ========================================================= */

  const [
    orders,
    setOrders
  ] = useState([])


  const [
    loading,
    setLoading
  ] = useState(true)


  const [
    refreshing,
    setRefreshing
  ] = useState(false)


  const [
    search,
    setSearch
  ] = useState('')


  /* =========================================================
     CREATE ORDER MODAL
     ========================================================= */

  const [
    createModalOpen,
    setCreateModalOpen
  ] = useState(false)


  const [
    clientMode,
    setClientMode
  ] = useState('ANONYMOUS')


  const [
    clientId,
    setClientId
  ] = useState('')


  const [
    creating,
    setCreating
  ] = useState(false)


  /* =========================================================
     CANCEL
     ========================================================= */

  const [
    cancelingId,
    setCancelingId
  ] = useState(null)


  /* =========================================================
     USER
     ========================================================= */

  const username =
    useMemo(
      () => getCurrentUsername(),
      []
    )


  /* =========================================================
     LOAD ORDERS
     ========================================================= */

  const loadOrders =
    async (
      showRefresh = false
    ) => {

      try {

        if (showRefresh) {
          setRefreshing(true)
        }


        const data =
          await getOrders()


        setOrders(
          Array.isArray(data)
            ? data
            : []
        )

      } catch (error) {

        toast.error(
          error.message ||
          'Unable to load orders.'
        )

      } finally {

        setLoading(false)
        setRefreshing(false)
      }
    }


  useEffect(
    () => {

      loadOrders()

    },
    []
  )


  /* =========================================================
     OPEN CREATE MODAL
     ========================================================= */

  const openCreateModal =
    () => {

      setClientMode(
        'ANONYMOUS'
      )

      setClientId('')

      setCreateModalOpen(true)
    }


  /* =========================================================
     CLOSE CREATE MODAL
     ========================================================= */

  const closeCreateModal =
    () => {

      if (creating) {
        return
      }


      setCreateModalOpen(false)

      setClientMode(
        'ANONYMOUS'
      )

      setClientId('')
    }


  /* =========================================================
     CHANGE CLIENT MODE
     ========================================================= */

  const handleClientModeChange =
    mode => {

      setClientMode(mode)


      if (
        mode === 'ANONYMOUS'
      ) {

        setClientId('')
      }
    }


  /* =========================================================
     CREATE ORDER
     ========================================================= */

  const handleCreateOrder =
    async event => {

      event.preventDefault()


      /*
       * Loyal customer:
       * clientId is temporarily entered manually.
       *
       * Later this will be replaced by real Client-service
       * search by phone / reference / loyalty card.
       */

      if (
        clientMode === 'LOYAL' &&
        !clientId
      ) {

        toast.error(
          'Client ID is required for a loyal customer.'
        )

        return
      }


      const parsedClientId =
        clientMode === 'LOYAL'
          ? Number(clientId)
          : null


      if (
        clientMode === 'LOYAL' &&
        (
          !Number.isInteger(parsedClientId) ||
          parsedClientId <= 0
        )
      ) {

        toast.error(
          'Client ID must be valid.'
        )

        return
      }


      try {

        setCreating(true)


        const newOrder =
          await createOrder({

            clientMode,

            clientId:
              parsedClientId
          })


        /*
         * Add returned order immediately
         * to the current table.
         */

        if (newOrder) {

          setOrders(
            current => [
              newOrder,
              ...current
            ]
          )
        }


        setClientMode(
          'ANONYMOUS'
        )

        setClientId('')

        setCreateModalOpen(false)


        toast.success(
          'Order created successfully.'
        )

      } catch (error) {

        toast.error(
          error.message ||
          'Unable to create order.'
        )

      } finally {

        setCreating(false)
      }
    }


  /* =========================================================
     CANCEL ORDER
     ========================================================= */

  const handleCancelOrder =
    async orderId => {

      const confirmed =
        window.confirm(
          'Are you sure you want to cancel this order?'
        )


      if (!confirmed) {
        return
      }


      try {

        setCancelingId(
          orderId
        )


        const updated =
          await cancelOrder(
            orderId
          )


        /*
         * Normal case:
         * backend returns updated OrderResponse.
         */

        if (updated?.id) {

          setOrders(
            current =>
              current.map(
                order =>
                  order.id === orderId
                    ? updated
                    : order
              )
          )

        } else {

          /*
           * Temporary safety while the backend
           * cancel method is still being finalized.
           */

          await loadOrders()
        }


        toast.success(
          'Order canceled.'
        )

      } catch (error) {

        toast.error(
          error.message ||
          'Unable to cancel order.'
        )

      } finally {

        setCancelingId(null)
      }
    }


  /* =========================================================
     OPEN ORDER
     ========================================================= */

  const handleOpenOrder =
    order => {

      /*
       * We will create this page when the
       * cart / order details flow is implemented.
       */

      toast(
        `Order ${order.orderReference} details will be added next.`
      )
    }


  /* =========================================================
     LOGOUT
     ========================================================= */

  const handleLogout =
    () => {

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
     FILTER
     ========================================================= */

  const filteredOrders =
    useMemo(
      () => {

        const value =
          search
            .trim()
            .toLowerCase()


        if (!value) {
          return orders
        }


        return orders.filter(
          order => {

            const reference =
              order.orderReference
                ?.toLowerCase() || ''


            const clientReference =
              order.clientReference
                ?.toLowerCase() || ''


            const clientType =
              order.clientType
                ?.toLowerCase() || ''


            return (
              reference.includes(value)

              ||

              String(
                order.id ?? ''
              ).includes(value)

              ||

              clientReference.includes(value)

              ||

              clientType.includes(value)
            )
          }
        )
      },

      [
        orders,
        search
      ]
    )


  /* =========================================================
     STATISTICS
     ========================================================= */

  const editingCount =
    orders.filter(
      order =>
        order.status === 'EDITING'
    ).length


  const confirmedCount =
    orders.filter(
      order =>
        order.status === 'CONFIRMED'
    ).length


  const canceledCount =
    orders.filter(
      order =>
        order.status === 'CANCELED'
    ).length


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

        activePage="cashier"

        onNavigate={
          path =>
            navigate(path)
        }

        onSettings={
          () =>
            toast(
              'Settings will be added later.'
            )
        }
      />


      {/* =====================================================
          MAIN
          ===================================================== */}

      <div
        className="
          min-h-[100dvh]
          lg:pl-[260px]
        "
      >

        {/* ===================================================
            HEADER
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

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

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

              <Store
                className="
                  h-5
                  w-5
                "
              />

            </button>


            <div>

              <h1
                className="
                  text-lg
                  font-bold

                  tracking-[-0.03em]

                  text-slate-950
                "
              >
                Cashier
              </h1>


              <p
                className="
                  hidden

                  text-[11px]
                  text-slate-400

                  sm:block
                "
              >
                Orders and checkout management
              </p>

            </div>

          </div>


          <button
            type="button"

            onClick={
              openCreateModal
            }

            className="
              flex
              h-10

              items-center
              gap-2

              rounded-xl

              bg-emerald-600

              px-4

              text-sm
              font-semibold

              text-white

              transition

              hover:bg-emerald-700
            "
          >

            <Plus
              className="
                h-4
                w-4
              "
            />

            New order

          </button>

        </header>


        {/* ===================================================
            CONTENT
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
              INTRO
              ================================================= */}

          <motion.div

            initial={{
              opacity: 0,
              y: 8
            }}

            animate={{
              opacity: 1,
              y: 0
            }}

            className="
              mb-7
            "
          >

            <p
              className="
                text-sm
                font-semibold
                text-emerald-600
              "
            >
              Point of sale
            </p>


            <h2
              className="
                mt-1

                text-2xl
                font-bold

                tracking-[-0.04em]

                text-slate-950
              "
            >
              Order management
            </h2>


            <p
              className="
                mt-2

                text-sm
                text-slate-500
              "
            >
              Create and manage supermarket customer orders.
            </p>

          </motion.div>


          {/* =================================================
              STATISTICS
              ================================================= */}

          <section
            className="
              grid
              gap-4

              sm:grid-cols-2
              xl:grid-cols-4
            "
          >

            <StatCard
              label="Total orders"
              value={orders.length}
              icon={ShoppingCart}
            />


            <StatCard
              label="Editing"
              value={editingCount}
              icon={ReceiptText}
            />


            


            <StatCard
              label="Confirmed"
              value={confirmedCount}
              icon={PackageCheck}
            />


            <StatCard
              label="Canceled"
              value={canceledCount}
              icon={XCircle}
            />

          </section>


          {/* =================================================
              ORDERS
              ================================================= */}

          <section
            className="
              mt-7

              overflow-hidden

              rounded-2xl

              border
              border-slate-200/80

              bg-white

              shadow-sm
            "
          >

            {/* ===============================================
                TABLE HEADER
                =============================================== */}

            <div
              className="
                flex
                flex-col

                gap-4

                border-b
                border-slate-100

                p-5

                sm:flex-row
                sm:items-center
                sm:justify-between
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
                  Orders
                </h3>


                <p
                  className="
                    mt-1

                    text-xs
                    text-slate-400
                  "
                >
                  {orders.length} orders registered
                </p>

              </div>


              <div
                className="
                  flex
                  items-center
                  gap-2
                "
              >

                <div
                  className="
                    relative
                  "
                >

                  <Search
                    className="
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
                    value={search}

                    onChange={
                      event =>
                        setSearch(
                          event.target.value
                        )
                    }

                    placeholder="Search order..."

                    className="
                      h-10
                      w-[220px]

                      rounded-xl

                      border
                      border-slate-200

                      bg-slate-50

                      pl-9
                      pr-3

                      text-sm

                      outline-none

                      transition

                      focus:border-emerald-400
                      focus:bg-white

                      focus:ring-4
                      focus:ring-emerald-500/10
                    "
                  />

                </div>


                <button
                  type="button"

                  disabled={refreshing}

                  onClick={() =>
                    loadOrders(true)
                  }

                  className="
                    flex
                    h-10
                    w-10

                    items-center
                    justify-center

                    rounded-xl

                    border
                    border-slate-200

                    text-slate-500

                    transition

                    hover:bg-slate-50

                    disabled:opacity-50
                  "
                >

                  <RefreshCw
                    className={`
                      h-4
                      w-4

                      ${
                        refreshing
                          ? 'animate-spin'
                          : ''
                      }
                    `}
                  />

                </button>

              </div>

            </div>


            {/* ===============================================
                TABLE BODY
                =============================================== */}

            {
              loading

                ? (

                  <div
                    className="
                      flex
                      h-[250px]

                      items-center
                      justify-center

                      text-slate-400
                    "
                  >

                    <Loader2
                      className="
                        h-6
                        w-6

                        animate-spin
                      "
                    />

                  </div>
                )

                : filteredOrders.length === 0

                  ? (

                    <div
                      className="
                        flex
                        min-h-[280px]

                        flex-col

                        items-center
                        justify-center

                        px-4

                        text-center
                      "
                    >

                      <div
                        className="
                          flex
                          h-14
                          w-14

                          items-center
                          justify-center

                          rounded-2xl

                          bg-slate-100

                          text-slate-400
                        "
                      >

                        <ShoppingCart
                          className="
                            h-6
                            w-6
                          "
                        />

                      </div>


                      <h4
                        className="
                          mt-4

                          text-sm
                          font-semibold

                          text-slate-800
                        "
                      >
                        No orders found
                      </h4>


                      <p
                        className="
                          mt-1

                          text-xs
                          text-slate-400
                        "
                      >
                        Create your first cashier order.
                      </p>

                    </div>

                  )

                  : (

                    <div
                      className="
                        overflow-x-auto
                      "
                    >

                      <table
                        className="
                          w-full
                          min-w-[950px]
                        "
                      >

                        <thead>

                          <tr
                            className="
                              border-b
                              border-slate-100

                              bg-slate-50/60

                              text-left
                            "
                          >

                            <TableHeader>
                              Reference
                            </TableHeader>

                            <TableHeader>
                              Client
                            </TableHeader>

                            <TableHeader>
                              Type
                            </TableHeader>

                            <TableHeader>
                              Stock
                            </TableHeader>

                            <TableHeader>
                              Amount
                            </TableHeader>

                            <TableHeader>
                              Status
                            </TableHeader>

                            <TableHeader>
                              Created
                            </TableHeader>

                            <TableHeader>
                              Action
                            </TableHeader>

                          </tr>

                        </thead>


                        <tbody>

                          {
                            filteredOrders.map(
                              order => (

                                <OrderRow
                                  key={order.id}

                                  order={order}

                                  canceling={
                                    cancelingId ===
                                    order.id
                                  }

                                  onCancel={
                                    handleCancelOrder
                                  }

                                  onOpen={
                                    handleOpenOrder
                                  }
                                />

                              )
                            )
                          }

                        </tbody>

                      </table>

                    </div>
                  )
            }

          </section>

        </main>

      </div>


      {/* =====================================================
          CREATE ORDER MODAL
          ===================================================== */}

      <AnimatePresence>

        {
          createModalOpen && (

            <motion.div

              initial={{
                opacity: 0
              }}

              animate={{
                opacity: 1
              }}

              exit={{
                opacity: 0
              }}

              className="
                fixed
                inset-0
                z-[100]

                flex
                items-center
                justify-center

                bg-slate-950/35

                p-4

                backdrop-blur-[3px]
              "
            >

              <motion.div

                initial={{
                  opacity: 0,
                  y: 15,
                  scale: 0.98
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }}

                exit={{
                  opacity: 0,
                  y: 10,
                  scale: 0.98
                }}

                className="
                  w-full
                  max-w-[500px]

                  rounded-2xl

                  bg-white

                  p-6

                  shadow-2xl
                "
              >

                {/* ===========================================
                    MODAL HEADER
                    =========================================== */}

                <div
                  className="
                    flex
                    items-start
                    justify-between
                  "
                >

                  <div>

                    <h3
                      className="
                        text-lg
                        font-bold

                        text-slate-950
                      "
                    >
                      New order
                    </h3>


                    <p
                      className="
                        mt-1

                        text-xs
                        text-slate-400
                      "
                    >
                      Choose the customer type to start the sale.
                    </p>

                  </div>


                  <button
                    type="button"

                    disabled={creating}

                    onClick={
                      closeCreateModal
                    }

                    className="
                      rounded-lg

                      p-2

                      text-slate-400

                      transition

                      hover:bg-slate-100
                      hover:text-slate-700

                      disabled:opacity-40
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


                {/* ===========================================
                    FORM
                    =========================================== */}

                <form

                  onSubmit={
                    handleCreateOrder
                  }

                  className="
                    mt-6
                    space-y-5
                  "
                >

                  {/* =========================================
                      CLIENT TYPE
                      ========================================= */}

                  <div>

                    <label
                      className="
                        mb-2

                        block

                        text-xs
                        font-semibold

                        text-slate-700
                      "
                    >
                      Customer type
                    </label>


                    <div
                      className="
                        grid
                        gap-3

                        sm:grid-cols-2
                      "
                    >

                      {/* ANONYMOUS */}

                      <button
                        type="button"

                        onClick={() =>
                          handleClientModeChange(
                            'ANONYMOUS'
                          )
                        }

                        className={`
                          rounded-xl

                          border

                          p-4

                          text-left

                          transition

                          ${
                            clientMode === 'ANONYMOUS'

                              ? `
                                border-emerald-500
                                bg-emerald-50

                                ring-4
                                ring-emerald-500/10
                              `

                              : `
                                border-slate-200
                                bg-white

                                hover:border-slate-300
                                hover:bg-slate-50
                              `
                          }
                        `}
                      >

                        <div
                          className="
                            flex
                            items-center
                            gap-3
                          "
                        >

                          <div
                            className={`
                              flex
                              h-10
                              w-10

                              items-center
                              justify-center

                              rounded-xl

                              ${
                                clientMode === 'ANONYMOUS'

                                  ? `
                                    bg-emerald-100
                                    text-emerald-600
                                  `

                                  : `
                                    bg-slate-100
                                    text-slate-500
                                  `
                              }
                            `}
                          >

                            <UserRound
                              className="
                                h-5
                                w-5
                              "
                            />

                          </div>


                          <div>

                            <p
                              className="
                                text-sm
                                font-semibold

                                text-slate-900
                              "
                            >
                              Anonymous
                            </p>


                            <p
                              className="
                                mt-1

                                text-[11px]
                                text-slate-400
                              "
                            >
                              No loyalty account
                            </p>

                          </div>

                        </div>

                      </button>


                      {/* LOYAL */}

                      <button
                        type="button"

                        onClick={() =>
                          handleClientModeChange(
                            'LOYAL'
                          )
                        }

                        className={`
                          rounded-xl

                          border

                          p-4

                          text-left

                          transition

                          ${
                            clientMode === 'LOYAL'

                              ? `
                                border-emerald-500
                                bg-emerald-50

                                ring-4
                                ring-emerald-500/10
                              `

                              : `
                                border-slate-200
                                bg-white

                                hover:border-slate-300
                                hover:bg-slate-50
                              `
                          }
                        `}
                      >

                        <div
                          className="
                            flex
                            items-center
                            gap-3
                          "
                        >

                          <div
                            className={`
                              flex
                              h-10
                              w-10

                              items-center
                              justify-center

                              rounded-xl

                              ${
                                clientMode === 'LOYAL'

                                  ? `
                                    bg-emerald-100
                                    text-emerald-600
                                  `

                                  : `
                                    bg-slate-100
                                    text-slate-500
                                  `
                              }
                            `}
                          >

                            <UserRound
                              className="
                                h-5
                                w-5
                              "
                            />

                          </div>


                          <div>

                            <p
                              className="
                                text-sm
                                font-semibold

                                text-slate-900
                              "
                            >
                              Loyal customer
                            </p>


                            <p
                              className="
                                mt-1

                                text-[11px]
                                text-slate-400
                              "
                            >
                              Existing customer
                            </p>

                          </div>

                        </div>

                      </button>

                    </div>

                  </div>


                  {/* =========================================
                      LOYAL CLIENT ID
                      ========================================= */}

                  <AnimatePresence>

                    {
                      clientMode === 'LOYAL' && (

                        <motion.div

                          initial={{
                            opacity: 0,
                            height: 0
                          }}

                          animate={{
                            opacity: 1,
                            height: 'auto'
                          }}

                          exit={{
                            opacity: 0,
                            height: 0
                          }}

                        >

                          <label
                            className="
                              mb-2

                              block

                              text-xs
                              font-semibold

                              text-slate-700
                            "
                          >
                            Client ID
                          </label>


                          <div
                            className="
                              relative
                            "
                          >

                            <UserRound
                              className="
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
                              type="number"

                              min="1"

                              value={clientId}

                              onChange={
                                event =>
                                  setClientId(
                                    event.target.value
                                  )
                              }

                              placeholder="Enter loyal customer ID"

                              className={
                                inputClass
                              }
                            />

                          </div>


                          <p
                            className="
                              mt-2

                              text-[11px]
                              text-slate-400
                            "
                          >
                            Temporary field. It will later be replaced by customer search.
                          </p>

                        </motion.div>
                      )
                    }

                  </AnimatePresence>


                  {/* =========================================
                      INFORMATION
                      ========================================= */}

                  <div
                    className="
                      rounded-xl

                      border
                      border-slate-200

                      bg-slate-50

                      p-4
                    "
                  >

                    <p
                      className="
                        text-xs
                        leading-5

                        text-slate-500
                      "
                    >

                      {
                        clientMode === 'ANONYMOUS'

                          ? (
                            <>
                              The backend will request a technical anonymous customer from Client-service before creating the order.
                            </>
                          )

                          : (
                            <>
                              Cashier-service will verify the selected customer with Client-service before creating the order.
                            </>
                          )
                      }

                    </p>


                    <p
                      className="
                        mt-2

                        text-[11px]
                        text-slate-400
                      "
                    >
                      Stock is assigned automatically by the backend.
                    </p>

                  </div>


                  {/* =========================================
                      CREATE BUTTON
                      ========================================= */}

                  <button
                    type="submit"

                    disabled={creating}

                    className="
                      flex
                      h-12
                      w-full

                      items-center
                      justify-center

                      gap-2

                      rounded-xl

                      bg-slate-950

                      text-sm
                      font-semibold

                      text-white

                      transition

                      hover:bg-emerald-600

                      disabled:cursor-not-allowed
                      disabled:bg-slate-300
                    "
                  >

                    {
                      creating

                        ? (
                          <>

                            <Loader2
                              className="
                                h-4
                                w-4

                                animate-spin
                              "
                            />

                            Creating...

                          </>
                        )

                        : (
                          <>

                            <Plus
                              className="
                                h-4
                                w-4
                              "
                            />

                            Create order

                          </>
                        )
                    }

                  </button>

                </form>

              </motion.div>

            </motion.div>
          )
        }

      </AnimatePresence>

    </div>
  )
}


/* =========================================================
   STAT CARD
   ========================================================= */

function StatCard({
  label,
  value,
  icon: Icon
}) {

  return (

    <div
      className="
        rounded-2xl

        border
        border-slate-200/80

        bg-white

        p-5

        shadow-sm
      "
    >

      <div
        className="
          flex
          items-center
          justify-between
        "
      >

        <div>

          <p
            className="
              text-xs
              font-medium

              text-slate-400
            "
          >
            {label}
          </p>


          <p
            className="
              mt-2

              text-2xl
              font-bold

              tracking-[-0.04em]

              text-slate-950
            "
          >
            {value}
          </p>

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

    </div>
  )
}


/* =========================================================
   ORDER ROW
   ========================================================= */

function OrderRow({
  order,
  canceling,
  onCancel,
  onOpen
}) {

  const canCancel =
  order.status === 'EDITING'


  return (

    <tr
      className="
        border-b
        border-slate-100

        last:border-0

        transition

        hover:bg-slate-50/70
      "
    >

      {/* REFERENCE */}

      <TableCell>

        <div
          className="
            font-semibold

            text-slate-900
          "
        >
          {order.orderReference || '-'}
        </div>


        <div
          className="
            mt-1

            text-[10px]
            text-slate-400
          "
        >
          ID #{order.id}
        </div>

      </TableCell>


      {/* CLIENT */}

      <TableCell>

        {
          order.clientReference

            ? (
              <div>

                <p
                  className="
                    font-medium

                    text-slate-700
                  "
                >
                  {order.clientReference}
                </p>


                {
                  order.clientId && (

                    <p
                      className="
                        mt-1

                        text-[10px]
                        text-slate-400
                      "
                    >
                      ID #{order.clientId}
                    </p>
                  )
                }

              </div>
            )

            : (
              <span
                className="
                  text-slate-400
                "
              >
                Legacy client
              </span>
            )
        }

      </TableCell>


      {/* CLIENT TYPE */}

      <TableCell>

        <ClientTypeBadge
          type={
            order.clientType
          }
        />

      </TableCell>


      {/* STOCK */}

      <TableCell>

        {
          order.stockId
            ? `Stock #${order.stockId}`
            : '-'
        }

      </TableCell>


      {/* AMOUNT */}

      <TableCell>

        <span
          className="
            font-semibold

            text-slate-800
          "
        >

          {
            formatMoney(
              order.totalPrice
            )
          }

        </span>

      </TableCell>


      {/* STATUS */}

      <TableCell>

        <StatusBadge
          status={order.status}
        />

      </TableCell>


      {/* DATE */}

      <TableCell>

        {
          order.createdAt

            ? new Date(
                order.createdAt
              ).toLocaleString()

            : (
              <span
                className="
                  text-slate-400
                "
              >
                -
              </span>
            )
        }

      </TableCell>


      {/* ACTIONS */}

      <TableCell>

        <div
          className="
            flex
            items-center
            gap-2
          "
        >

          <button
            type="button"

            onClick={() =>
              onOpen(order)
            }

            className="
              flex
              h-9

              items-center
              gap-1

              rounded-lg

              border
              border-slate-200

              px-3

              text-xs
              font-semibold

              text-slate-600

              transition

              hover:bg-slate-50
            "
          >

            Open

            <ChevronRight
              className="
                h-3
                w-3
              "
            />

          </button>


          {
            canCancel && (

              <button
                type="button"

                disabled={canceling}

                onClick={() =>
                  onCancel(
                    order.id
                  )
                }

                className="
                  flex
                  h-9

                  items-center
                  justify-center

                  rounded-lg

                  px-3

                  text-xs
                  font-semibold

                  text-red-500

                  transition

                  hover:bg-red-50

                  disabled:opacity-50
                "
              >

                {
                  canceling

                    ? (
                      <Loader2
                        className="
                          h-4
                          w-4

                          animate-spin
                        "
                      />
                    )

                    : 'Cancel'
                }

              </button>
            )
          }

        </div>

      </TableCell>

    </tr>
  )
}


/* =========================================================
   STATUS BADGE
   ========================================================= */

function StatusBadge({
  status
}) {

  const classes = {

    EDITING:
      'bg-amber-50 text-amber-700 ring-amber-100',

    CONFIRMED:
      'bg-emerald-50 text-emerald-700 ring-emerald-100',

    CANCELED:
      'bg-red-50 text-red-600 ring-red-100'
  }


  return (

    <span
      className={`
        inline-flex

        rounded-lg

        px-2.5
        py-1

        text-[10px]
        font-bold

        ring-1

        ${
          classes[status] ||
          'bg-slate-100 text-slate-600 ring-slate-200'
        }
      `}
    >
      {status || 'UNKNOWN'}
    </span>
  )
}


/* =========================================================
   CLIENT TYPE BADGE
   ========================================================= */

function ClientTypeBadge({
  type
}) {

  if (!type) {

    return (

      <span
        className="
          inline-flex

          rounded-lg

          bg-slate-100

          px-2.5
          py-1

          text-[10px]
          font-bold

          text-slate-500

          ring-1
          ring-slate-200
        "
      >
        LEGACY
      </span>
    )
  }


  const className =
    type === 'LOYAL'

      ? `
        bg-violet-50
        text-violet-700
        ring-violet-100
      `

      : `
        bg-slate-100
        text-slate-600
        ring-slate-200
      `


  return (

    <span
      className={`
        inline-flex

        rounded-lg

        px-2.5
        py-1

        text-[10px]
        font-bold

        ring-1

        ${className}
      `}
    >
      {type}
    </span>
  )
}


/* =========================================================
   TABLE HEADER
   ========================================================= */

function TableHeader({
  children
}) {

  return (

    <th
      className="
        px-5
        py-3

        text-[10px]
        font-bold

        uppercase

        tracking-[0.08em]

        text-slate-400
      "
    >
      {children}
    </th>
  )
}


/* =========================================================
   TABLE CELL
   ========================================================= */

function TableCell({
  children
}) {

  return (

    <td
      className="
        px-5
        py-4

        text-xs
        text-slate-600
      "
    >
      {children}
    </td>
  )
}


/* =========================================================
   MONEY
   ========================================================= */

function formatMoney(
  value
) {

  return `${Number(
    value || 0
  ).toFixed(2)} MAD`
}


/* =========================================================
   JWT USERNAME
   ========================================================= */

function getCurrentUsername() {

  try {

    const token =
      localStorage.getItem(
        'token'
      )


    if (!token) {
      return 'User'
    }


    const payload =
      token.split('.')[1]


    if (!payload) {
      return 'User'
    }


    const normalized =
      payload
        .replace(/-/g, '+')
        .replace(/_/g, '/')


    const padded =
      normalized.padEnd(
        Math.ceil(
          normalized.length / 4
        ) * 4,
        '='
      )


    const data =
      JSON.parse(
        decodeURIComponent(

          window
            .atob(padded)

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
      )


    return (
      data.sub ||
      data.username ||
      'User'
    )

  } catch {

    return 'User'
  }
}


/* =========================================================
   INPUT CLASS
   ========================================================= */

const inputClass = `
  h-11
  w-full

  rounded-xl

  border
  border-slate-200

  bg-white

  pl-10
  pr-3

  text-sm
  text-slate-900

  outline-none

  transition

  placeholder:text-slate-400

  focus:border-emerald-500

  focus:ring-4
  focus:ring-emerald-500/10
`


export default Cashier