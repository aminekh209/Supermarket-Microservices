const CASHIER_URL =
  '/cashier-api/api'


/* =========================================================
   GENERIC REQUEST
   ========================================================= */

async function cashierRequest(
  url,
  options = {}
) {

  const token =
    localStorage.getItem(
      'token'
    )


  const response =
    await fetch(
      `${CASHIER_URL}${url}`,
      {
        ...options,

        headers: {

          'Content-Type':
            'application/json',

          ...(token
            ? {
                Authorization:
                  `Bearer ${token}`
              }
            : {}
          ),

          ...options.headers
        }
      }
    )


  const text =
    await response.text()


  let data = null


  if (text) {

    try {

      data =
        JSON.parse(text)

    } catch {

      data = text
    }
  }


  if (!response.ok) {

    throw new Error(

      data?.message ||

      data?.error ||

      data ||

      `Cashier request failed (${response.status}).`
    )
  }


  return data
}


/* =========================================================
   GET ALL ORDERS
   ========================================================= */

export function getOrders() {

  return cashierRequest(
    '/orders'
  )
}


/* =========================================================
   GET ORDER
   ========================================================= */

export function getOrderById(
  orderId
) {

  return cashierRequest(
    `/orders/${orderId}`
  )
}


/* =========================================================
   CREATE ORDER
   ========================================================= */

export function createOrder({
  clientMode,
  clientId
}) {

  return cashierRequest(
    '/orders',
    {
      method: 'POST',

      body:
        JSON.stringify({

          clientMode,

          clientId:
            clientMode === 'LOYAL'
              ? clientId
              : null
        })
    }
  )
}


/* =========================================================
   CANCEL ORDER
   ========================================================= */

export function cancelOrder(
  orderId
) {

  return cashierRequest(
    `/orders/${orderId}/cancel`,
    {
      method: 'POST'
    }
  )
}