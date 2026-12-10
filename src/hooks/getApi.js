


export default function getApi(url) {
	return fetch(url).then((response) => response.json());
}
