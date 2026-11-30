Real Backend Example
type Success = {
    success: true;
    data: string;
};

type ErrorResponse = {
    success: false;
    message: string;
};

function handleResponse(response: Success | ErrorResponse) {
    if (response.success) {
        console.log(response.data);
    } else {
        console.log(response.message);
    }
}

handleResponse({
    success: true,
    data: "User Created"
});

Output

User Created