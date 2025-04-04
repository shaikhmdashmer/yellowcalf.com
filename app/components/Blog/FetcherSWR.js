const FetcherSWR = async (url, query) => {
    const headersList = {
        "Content-Type": "application/json",
        "Accept": "application/json",
    };

    const response = await fetch(url, {
        method: "POST",
        headers: headersList,
        body: JSON.stringify({ query }), // Send dynamic query
    });

    if (!response.ok) {
        throw new Error('Failed to fetch data');
    }

    return response.json();
};

export default FetcherSWR;