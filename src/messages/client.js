(function () {
  'use strict'

  const url = 'wss://courselab.lnu.se/message-app/socket'
  const usernameInput = document.getElementById('username')
  const submit = document.getElementById('submit')
  const sendMessage = document.getElementById('send_message')
  const message = document.getElementById('message')
  const output = document.getElementById('output')

  // Connect to the server as soon as the window is opened

  console.log('Connecting to: ' + url)
  const websocket = new WebSocket(url)

  websocket.onopen = function () {
    console.log('The websocket is now open')
  }

  websocket.onmessage = function (event) {
    console.log('Receiving message: ' + event.data)
    const messageObject = JSON.parse(event.data)
    if (messageObject.type === 'message') {
      displayMessage(messageObject)
    }
  }

  websocket.onclose = function () {
    console.log('The websocket is now closed.')
  }

  /**
   * Display the message in the messages window.
   * @param  {object} messageObject the message object.
   */
  function displayMessage (messageObject) {
    const now = new Date()
    const timestamp = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })

    const messageContainer = document.getElementById('output');

    // Create a new message element
    const messageElement = document.createElement('div');
    messageElement.innerHTML = `<username>${messageObject.username}</username><br><div id="message_box"><message_text>${messageObject.data}</message_text><timestamp>${timestamp}</timestamp></div><br>`;

    // Append the new message element
    messageContainer.appendChild(messageElement);

    // Create an empty element for scrolling
    const emptyElement = document.createElement('div');
    messageContainer.appendChild(emptyElement);

    // Scroll to the latest message
    emptyElement.scrollIntoView({ behavior: 'smooth', block: 'end', inline: 'end' });


  }

  /**
   * If a user submits a non-empty username change it.
   */
  submit.addEventListener('click', function () {
    if (usernameInput.value !== '') {
      localStorage.setItem('username', usernameInput.value)
    }
  })

  /**
   * What to do when user clicks to send a message.
   */
  sendMessage.addEventListener('click', function () {
    if (localStorage.getItem('username') === '') {
      alert('You have to submit a username to send messages.')
      return
    }
    if (message.value === '') {
      alert('Cannot send an empty message.')
      return
    }
    const messageText = message.value
    message.value = ''
    const messageJson = {
      type: 'message',
      data: messageText,
      username: localStorage.getItem('username'),
      key: 'eDBE76deU7L0H9mEBgxUKVR0VCnq0XBd'
    }

    if (!websocket || websocket.readyState === 3) {
      console.log('The websocket is not connected to a server.')
    } else {
      websocket.send(JSON.stringify(messageJson))
      console.log('Sending message: ' + messageText)
    }
  })

  /**
   * Close the connection to the server when the window is closed.
   */
  function handleClose () {
    console.log('Closing websocket.')
    websocket.close()
  }

  /**
   * What to do when the window is closed.
   */
  window.addEventListener('beforeunload', function (event) {
    event.preventDefault()
    handleClose()
  })
})()
