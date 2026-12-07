import fetch from 'node-fetch'

export const handler = async (event) => {
	const params = event.queryStringParameters 
	const { action, city, lat, lon, query } = params || {}
	const { API_KEY } = process.env
	
	try {
		// visual crossing - weather
		if(action === 'weather') {
			if(!city) {
				return {
					statusCode: 400,
					body: JSON.stringify({ error: 'City is required' })
				};
			}

			const CITY_URL = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&key=${API_KEY}&contentType=json`

			const response = await fetch(CITY_URL) 
			
			if(!response.ok) {
				return {
					statusCode: response.status,
					body: JSON.stringify({
						error: 'Weather API error'
					})
				}
			}
			const data = await response.json()

			return {
				statusCode: 200, 
				body: JSON.stringify({
					city: data
				})
			}
		}

		// nominatim - reverse geocoding
		if(action === 'reverse') {
			if(!lat || !lon) {
				return {
					statusCode: 400, 
					body: JSON.stringify({ error: 'Coordinates are reqiured' })
				}
			}
			
			const url = new URL(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&accept-language=en`)

			const response = await fetch(url, {
				headers: {
					'User-Agent': 'WeatherApp', 
					'Accept': 'application/json'
				}
			});

			if(!response.ok) {
				throw new Error('Nominatim reverse API error')
			}

			const data = await response.json(); 

			return {
				statusCode: 200, 
				body: JSON.stringify({
					country: data?.address?.country || null
				})
			};
		}

		// nominatim - search/input type
		if(action === 'search') {
			if(!query) {
				return {
					statusCode: 400, 
					body: JSON.stringify({ error: 'Query is required' })
				}
			}
			const url = new URL(`https://nominatim.openstreetmap.org/search?q=${query}&format=json&addressdetails=1&limit=1`)

			const response = await fetch(url, {
				headers: {
					'User-Agent': 'WeatherApp',
					'Accept': 'application/json'
				}
			})
			if(!response.ok) {
				throw new Error('Nominatim search API error')
			}

			const data = await response.json();

			const type = data?.length > 0 ? data[0].addresstype || data[0].type : 'unknown'

			return {
				statusCode: 200,
				body: JSON.stringify({ type })
			}
		}

		return {
			statusCode: 400, 
			body: JSON.stringify({ error: 'Invalid Action'})
		}
	} catch (error) {
		console.log(error)
	}
}