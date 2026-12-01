exports.handler = async function(event) {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    const { email, groupId } = JSON.parse(event.body);

    const response = await fetch('https://connect.mailerlite.com/api/subscribers', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${process.env.MAILERLITE_API_KEY}`
        },
        body: JSON.stringify({
            email: email,
            groups: [groupId]
        })
    });

    return {
        statusCode: response.ok ? 200 : 500,
        body: JSON.stringify({ ok: response.ok })
    };
};
