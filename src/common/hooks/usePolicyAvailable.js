import { useEffect, useState } from 'react';

// True when the server has a policy file configured (POLICY_FILE) and serves it at /policy
export default function usePolicyAvailable() {
	const [available, setAvailable] = useState(false);

	useEffect(() => {
		fetch('/policy', { method: 'HEAD' })
			.then((res) => setAvailable(res.ok))
			.catch(() => setAvailable(false));
	}, []);

	return available;
}
