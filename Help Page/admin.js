document.addEventListener('DOMContentLoaded', () => {
	const adminForm = document.getElementById('admin-form');
	const loadButton = document.getElementById('load-button');
	const newButton = document.getElementById('new-button');
	const loadBlockName = document.getElementById('load-block-name');
	const messageArea = document.getElementById('message-area');

	/**
	 * Resets the form to a blank state
	 */
	function clearForm() {
		adminForm.reset();
		document.getElementById('block-id').value = ''; // Clear hidden ID
	}

	/**
	 * Displays a status message (success or error)
	 */
	function showMessage(type, text) {
		messageArea.textContent = text;
		messageArea.className = `message-area message-${type}`;
	}

	/**
	 * Loads existing block data into the form
	 */
	async function loadBlockData() {
		const blockName = loadBlockName.value.trim();
		if (!blockName) {
			showMessage('error', 'Please enter a block name to load.');
			return;
		}

		try {
			const response = await fetch(`get_block.php?name=${encodeURIComponent(blockName)}`);
			const result = await response.json();

			if (result.status === 'success') {
				const data = result.data;
				// Populate all form fields
				for (const key in data) {
					const field = document.getElementById(key);
					if (field) {
						if (field.type === 'checkbox') {
							field.checked = !!data[key];
						} else {
							field.value = data[key] || '';
						}
					}
				}
				showMessage('success', `Successfully loaded '${data.block_name}'.`);
			} else {
				showMessage('error', result.message);
				clearForm(); // Clear form if not found
			}
		} catch (error) {
			showMessage('error', `Failed to fetch data: ${error.message}`);
		}
	}

	/**
	 * Saves form data (POST to save_block.php)
	 */
	async function saveBlockData(event) {
		event.preventDefault(); // Stop form from submitting normally

		// Collect form data into an object
		const formData = new FormData(adminForm);
		const data = {};
		formData.forEach((value, key) => {
			data[key] = value;
		});

		// Ensure checkbox values are sent correctly (as booleans)
		data.is_design_block = document.getElementById('is_design_block').checked;
		data.is_dictionary = document.getElementById('is_dictionary').checked;
		data.is_setup = document.getElementById('is_setup').checked;
		data.is_loop = document.getElementById('is_loop').checked;

		try {
			const response = await fetch('save_block.php', {
				body: JSON.stringify(data),
				headers: {
					'Content-Type': 'application/json',
				},
				method: 'POST',
			});

			const result = await response.json();

			if (result.status === 'success') {
				showMessage('success', result.message);
				// If it was a new block, clear the form
				if (!data.id) {
					clearForm();
				}
			} else {
				showMessage('error', result.message);
			}
		} catch (error) {
			showMessage('error', `Failed to save: ${error.message}`);
		}
	}

	// --- Event Listeners ---
	loadButton.addEventListener('click', loadBlockData);
	newButton.addEventListener('click', () => {
		clearForm();
		loadBlockName.value = '';
		showMessage('success', 'Form cleared for new block entry.');
	});
	adminForm.addEventListener('submit', saveBlockData);
});
