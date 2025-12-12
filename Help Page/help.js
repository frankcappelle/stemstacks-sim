document.addEventListener('DOMContentLoaded', () => {
	const searchBar = document.getElementById('search-bar');
	const resultsContainer = document.getElementById('results-container');
	const loadingSpinner = document.getElementById('loading');

	let searchTimeout;

	// --- Utility Functions ---

	function debounce(func, delay) {
		return function (...args) {
			clearTimeout(searchTimeout);
			searchTimeout = setTimeout(() => {
				func.apply(this, args);
			}, delay);
		};
	}

	function getSearchTermFromURL() {
		const params = new URLSearchParams(window.location.search);

		if (params.has('q')) {
			return params.get('q');
		}

		// Handle the custom ?=dc-motor format
		const rawSearch = window.location.search.substring(1);
		if (rawSearch.startsWith('=')) {
			return rawSearch.substring(1);
		}

		// Handle hash-based search
		const hash = window.location.hash.substring(1);
		if (hash) {
			return decodeURIComponent(hash);
		}

		return null;
	}
	// --- Core Functions ---

	async function performSearch(term) {
		loadingSpinner.style.display = 'block';
		resultsContainer.innerHTML = ''; // Clear previous results

		try {
			const response = await fetch(`search.php?q=${encodeURIComponent(term)}`);
			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}
			const result = await response.json();

			if (result.status === 'success') {
				displayResults(result.data);
			} else {
				throw new Error(result.message || 'Failed to fetch data');
			}
		} catch (error) {
			console.error('Search failed:', error);
			resultsContainer.innerHTML = `<p class="no-results">Error loading results. Please try again.</p>`;
		} finally {
			loadingSpinner.style.display = 'none';
		}
	}

	/**
	 * Groups blocks by category and displays them
	 */
	function displayResults(blocks) {
		resultsContainer.innerHTML = ''; // Clear spinner

		if (blocks.length === 0) {
			resultsContainer.innerHTML = `<p class="no-results">No blocks found matching your search.</p>`;
			return;
		}

		// Group blocks by all three category levels
		const groups = blocks.reduce((acc, block) => {
			// CHANGED: The group key now includes category2_name
			const groupKey = [block.workspace_name, block.category1_name, block.category2_name]
				.filter(Boolean)
				.join(' -> ');

			if (!acc[groupKey]) {
				acc[groupKey] = {
					blocks: [],
					category1_img_url: block.category1_img_url,
					category1_name: block.category1_name,
					category2_img_url: block.category2_img_url, // CHANGED: Added this
					category2_name: block.category2_name, // CHANGED: Added this
					workspace_img_url: block.workspace_img_url,
					workspace_name: block.workspace_name,
				};
			}
			acc[groupKey].blocks.push(block);
			return acc;
		}, {});

		// Sort groups alphabetically
		const sortedGroupKeys = Object.keys(groups).sort();

		// Create HTML for each group
		for (const key of sortedGroupKeys) {
			const group = groups[key];
			const groupElement = document.createElement('section');
			groupElement.className = 'category-group';

			// Create category header
			const categoryHeader = document.createElement('div');
			categoryHeader.className = 'category-header';

			// Add images if they exist
			const wsImage = group.workspace_img_url
				? `<img src="${group.workspace_img_url}" alt="${group.workspace_name} icon" class="category-icon">`
				: '';
			const cat1Image = group.category1_img_url
				? `<img src="${group.category1_img_url}" alt="${group.category1_name} icon" class="category-icon">`
				: '';
			// CHANGED: Added category 2 image
			const cat2Image = group.category2_img_url
				? `<img src="${group.category2_img_url}" alt="${group.category2_name} icon" class="category-icon">`
				: '';

			// CHANGED: Added cat2Image to the HTML
			categoryHeader.innerHTML = `<h2>${wsImage}${cat1Image}${cat2Image}</h2>`;

			// Create container for blocks
			const blocksContainer = document.createElement('div');
			blocksContainer.className = 'category-blocks';

			// Create and add block cards
			group.blocks.forEach((block) => {
				blocksContainer.appendChild(createBlockCard(block));
			});

			groupElement.appendChild(categoryHeader);
			groupElement.appendChild(blocksContainer);
			resultsContainer.appendChild(groupElement);
		}
	}

	function createBlockCard(block) {
		const card = document.createElement('article');
		card.className = 'help-card';
		card.id = `block-${block.block_name.replace(/\s+/g, '-')}`;

		// Build category path string, filtering out any null/empty names
		const path = [block.workspace_name, block.category1_name, block.category2_name]
			.filter(Boolean)
			.join(' &raquo; ');

		// Helper to create badge HTML
		const createBadge = (label, isTrue) => {
			const A = isTrue ? 'true' : 'false';
			return `<span class="badge badge-${A}">${label}</span>`;
		};

		// Note: We don't display category2_img_url here, but it's available
		// in block.category2_img_url if you wanted to add it to the path.

		card.innerHTML = `
            <div class="card-header">
                <h3>${block.block_name}</h3>
                <span class="category-path">${path}</span>
            </div>
            <div class="card-content">
                <div class="card-image-container">
                    <img src="${block.block_image_url}" alt="${block.block_name} block image">
                </div>
                <div class="card-info">
                    <h4>Description</h4>
                    <p>${block.description || 'No description available.'}</p>
                    
                    <h4>Additional Information</h4>
                    <p>${block.additional_info || 'None.'}</p>

                    <div class="badge-container">
                        ${createBadge('Design Tab', block.is_design_block)}
                        ${createBadge('Build Tab', block.is_build_tab)}
                        ${createBadge('Dictionary', block.is_dictionary)}
                        ${createBadge('Setup', block.is_setup)}
                        ${createBadge('Loop', block.is_loop)}
                    </div>
                </div>
            </div>
        `;
		return card;
	}

	function handleInitialLoadSearch() {
		const searchTerm = getSearchTermFromURL();
		if (searchTerm) {
			searchBar.value = searchTerm;
			performSearch(searchTerm).then(() => {
				const elementId = `block-${searchTerm.replace(/\s+/g, '-')}`;
				const targetElement = document.getElementById(elementId);
				if (targetElement) {
					targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
					targetElement.style.boxShadow = '0 0 15px 5px rgba(52, 152, 219, 0.5)';
				}
			});
		} else {
			performSearch('');
		}
	}

	// --- Event Listeners ---
	window.addEventListener('load', handleInitialLoadSearch);
	searchBar.addEventListener(
		'input',
		debounce((e) => {
			performSearch(e.target.value);
		}, 300),
	);
});
