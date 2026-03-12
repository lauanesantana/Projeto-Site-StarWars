async function fetchData(endpoint) {
    const cacheKey = `swapi_${endpoint}`;
    const cached = localStorage.getItem(cacheKey);

    if (cached) {
        return JSON.parse(cached);
    }

    const response = await fetch(`https://swapi.info/api/${endpoint}/`);
    const data = await response.json();

    localStorage.setItem(cacheKey, JSON.stringify(data));
    return data;
}