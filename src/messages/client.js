(function () {
  'use strict'

  const url = 'wss://courselab.lnu.se/message-app/socket'
  const usernameInput = document.getElementById('username')
  const submit = document.getElementById('submit')
  const sendMessage = document.getElementById('send_message')
  const message = document.getElementById('message')
  const close = document.getElementById('close')
  const output = document.getElementById('output')
  let username = 'Anonymous User'

  // Connect to the server as soon as the window is opened

  console.log('Connecting to: ' + url)
  const websocket = new WebSocket(url)

  websocket.onopen = function () {
    console.log("The websocket is now open using '" + websocket.protocol + "'.")
    console.log(websocket)
    outputLog("The websocket is now open using '" + websocket.protocol + "'.")
  }

  websocket.onmessage = function (event) {
    console.log('Receiving message: ' + event.data)
    console.log(event)
    console.log(websocket)
    outputLog('Server said: ' + event.data)
  }

  websocket.onclose = function () {
    console.log('The websocket is now closed.')
    console.log(websocket)
    outputLog('Websocket is now closed.')
  }

  /**
   * Log output to web browser.
   * @param  {string} message to output in the browser window.
   * @returns {void}
   */
  function outputLog (message) {
    const now = new Date()
    const timestamp = now.toLocaleTimeString()

    output.innerHTML += `${timestamp} ${message}<br>`
    output.scrollTop = output.scrollHeight
  }

  submit.addEventListener('click', function () {
    if (usernameInput.value !== '') {
      username = usernameInput.value
    }
  })

  /**
   * What to do when user clicks to send a message.
   */
  sendMessage.addEventListener('click', function () {
    const messageText = message.value
    message.value = ''
    const messageJson = {
      type: 'message',
      data: messageText,
      username,
      key: 'eDBE76deU7L0H9mEBgxUKVR0VCnq0XBd'
    }

    if (!websocket || websocket.readyState === 3) {
      console.log('The websocket is not connected to a server.')
    } else {
      websocket.send(JSON.stringify(messageJson))
      console.log('Sending message: ' + messageText)
      outputLog('You said: ' + messageText)
    }
  })

  /**
   * Close the window's connection to the server.
   */
  close.addEventListener('click', function () {
    console.log('Closing websocket.')
    websocket.send('Client closing connection by intention.')
    websocket.close()
    console.log(websocket)
    outputLog('Prepare to close websocket.')
  })
})()
