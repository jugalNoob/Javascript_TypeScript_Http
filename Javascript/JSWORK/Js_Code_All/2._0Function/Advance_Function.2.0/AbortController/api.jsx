const getapi = async () => {

    const controller = new AbortController()

    const timeout = setTimeout(() => {
        controller.abort()
    }, 200)

    try {

        console.time('start')

        const response = await fetch(
            'https://jsonplaceholder.typicode.com/users',
            {
                signal: controller.signal
            }
        )

        const data = await response.json()

        console.log(data)

        console.timeEnd('start')

    } catch (error) {

        if (error.name === 'AbortError') {

            console.log('Request Cancelled')

        } else {

            console.log(error)
        }

    } finally {

        clearTimeout(timeout)
    }
}