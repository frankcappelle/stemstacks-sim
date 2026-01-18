/**
 * Custom dropdown field that supports both grid layout and image options.
 */

import {
	BlockSvg,
	Css,
	DropDownDiv,
	FieldDropdown,
	type FieldDropdownConfig,
	type FieldDropdownValidator,
	fieldRegistry,
	type MenuGenerator,
	registry,
	utils,
} from 'blockly';

/**
 * Configuration object for ImageGridDropdown field.
 */
export interface GridDropdownConfig extends FieldDropdownConfig {
	columns?: string | number;
	primaryColour?: string;
	borderColour?: string;
}

/**
 * Configuration for creating ImageGridDropdown from JSON.
 */
export interface GridDropdownFromJsonConfig extends GridDropdownConfig {
	options?: MenuGenerator;
}

/**
 * Custom dropdown field that supports both grid layout and image options.
 * This combines the functionality of Blockly's FieldDropdown with grid layout support.
 */
export class GridDropdown extends FieldDropdown {
	/**
	 * The number of columns in the grid. Default is 3.
	 */
	private columns = 3;
	private primaryColour?: string;
	private borderColour?: string;
	private selectedImg: HTMLImageElement | null = null;

	/**
	 * Constructor for ImageGridDropdown.
	 *
	 * @param menuGenerator Options for the dropdown menu
	 * @param validator Function to validate changes to field value
	 * @param config Additional configuration options
	 */
	constructor(
		menuGenerator: MenuGenerator,
		validator?: FieldDropdownValidator,
		config?: GridDropdownConfig,
	) {
		super(menuGenerator, validator, config);

		// Set columns from config
		if (config?.columns) {
			this.setColumnsInternal(config.columns);
		}

		// Set colors from config
		if (config?.primaryColour) {
			this.primaryColour = config.primaryColour;
		}
		if (config?.borderColour) {
			this.borderColour = config.borderColour;
		}
	}

	/**
	 * Create from JSON configuration.
	 */
	static fromJson(config: GridDropdownFromJsonConfig) {
		if (!config.options) {
			throw new Error(
				'options are required for the dropdown field. The ' +
					'options property must be assigned an array of ' +
					'[humanReadableValue, languageNeutralValue] tuples.',
			);
		}
		return new GridDropdown(config.options, undefined, config);
	}

	/**
	 * Set the number of columns.
	 */
	setColumns(columns: number) {
		this.setColumnsInternal(columns);
	}

	/**
	 * Internal helper to set columns.
	 */
	private setColumnsInternal(columns: string | number) {
		const cols = typeof columns === 'string' ? parseInt(columns) : columns;
		if (!Number.isNaN(cols) && cols >= 1) {
			this.columns = cols;
		}
	}

	/**
	 * Handle image dropdown options in the rendered field
	 * @public
	 */
	public initView() {
		super.initView();
		this.updateImage_();
	}

	/**
	 * Updates the dropdown arrow display after changing the value.
	 * @protected
	 */
	protected render_() {
		super.render_();
		this.updateImage_();
	}

	/**
	 * Updates the displayed image when needed.
	 * @private
	 */
	private updateImage_() {
		// Clean up any previously created image element
		if (this.selectedImg?.parentNode) {
			this.selectedImg.parentNode.removeChild(this.selectedImg);
			this.selectedImg = null;
		}

		// Check if the selected option is an image
		const options = this.getOptions(false);
		for (let i = 0; i < options.length; i++) {
			if (options[i][1] === this.value_) {
				const option = options[i][0] as any;
				if (typeof option === 'object' && option.src) {
					// Get the text element
					const textElement = this.textElement_;
					if (textElement && this.fieldGroup_) {
						// Hide the text element
						textElement.style.display = 'none';

						// Create the image element
						this.selectedImg = document.createElement('img');
						this.selectedImg.src = option.src;
						this.selectedImg.alt = option.alt || '';
						this.selectedImg.className = 'blocklyFieldGridDropdownImage';
						this.selectedImg.style.width = `${option.width || 32}px`;
						this.selectedImg.style.height = `${option.height || 32}px`;

						// Append the image to the field group
						this.fieldGroup_.appendChild(this.selectedImg);
					}
					break;
				}
			}
		}
	}

	/**
	 * Creates a custom menu for the dropdown to handle images.
	 * @protected
	 */
	protected showEditor_(e?: MouseEvent) {
		// Use more of Blockly's built-in dropdown functionality
		super.showEditor_(e);

		// Apply custom styling for grid layout
		const menuElement = this.menu_?.getElement() ?? null;
		if (menuElement) {
			utils.dom.addClass(menuElement, 'fieldGridDropDownContainer');
			menuElement.style.gridTemplateColumns = `repeat(${this.columns}, 1fr)`;

			// Process menu items to add images where needed
			const menuItems = menuElement.childNodes;
			const options = this.getOptions(false);

			for (let i = 0; i < menuItems.length; i++) {
				const menuItem = menuItems[i] as HTMLElement;
				const option = options[i]?.[0] as any;
				// Check if this option is an image
				if (typeof option === 'object' && option.src) {
					// Clear existing content
					menuItem.innerHTML = '';

					// Create and append image
					const img = document.createElement('img');
					img.src = option.src;
					img.alt = option.alt || '';
					img.className = 'blocklyFieldGridDropdownMenuItem';
					menuItem.appendChild(img);
				}
			}
		}

		// Set colors
		const colours = this.getColours();
		if (colours?.border) {
			DropDownDiv.setColour(colours.primary, colours.border);
		}
	}

	/**
	 * Get colors for the dropdown.
	 */
	private getColours() {
		if (this.primaryColour && this.borderColour) {
			return {
				border: this.borderColour,
				primary: this.primaryColour,
			};
		}

		const sourceBlock = this.getSourceBlock();
		if (!(sourceBlock instanceof BlockSvg)) return;

		const colourSource = sourceBlock.isShadow() ? sourceBlock.getParent() : sourceBlock;
		if (!colourSource) return;

		return {
			border: this.borderColour ?? colourSource.getColourTertiary(),
			primary: this.primaryColour ?? colourSource.getColour(),
		};
	}
}

if (!registry.hasItem('Field', 'field_grid_dropdown_base64')) {
	console.log('Registering field_grid_dropdown_base64');
	// Register the custom field type
	fieldRegistry.register('field_grid_dropdown_base64', GridDropdown);
}

// Register CSS for grid layout with image support
Css.register(`
/** Setup grid layout of DropDown */
 .fieldGridDropDownContainer.blocklyMenu {
   display: grid;
   grid-gap: 8px;
   padding: 8px;
   }
 
 /* Base styles for dropdown menu items */
 .fieldGridDropDownContainer .blocklyMenuItem {
   display: flex !important;
   align-items: center !important;
   justify-content: center !important;
   width: 100px !important; /* fit 90px image + 4px padding*2 + 1px border*2 */
   height: 100px !important;
   border: 1px solid rgba(243, 221, 25, 0.82);
   border-radius: 4px;
   color: white;
   padding: 4px !important; /* Uniform padding on all sides */
   box-sizing: border-box;
   overflow: hidden;
   min-width: auto;
   font-size: 18px !important;
   font-weight: bold;
   /* Ensure the item itself is centered if the grid cell is larger */
   justify-self: center;
 }
 
 /* Change look of selected cell */
 .fieldGridDropDownContainer .blocklyMenuItem .blocklyMenuItemCheckbox {
   display: none; /* Hide checkmark */
 }
 
 .fieldGridDropDownContainer .blocklyMenuItem.blocklyMenuItemSelected {
   background-color: rgb(5, 170, 247);
 }
 
 /* Change look of focus/highlighted cell */
 .fieldGridDropDownContainer .blocklyMenuItem.blocklyMenuItemHighlight {
   /* Remove box-shadow effect */
   filter: brightness(0.85); /* Darken the item by reducing brightness */
 }
 
 .fieldGridDropDownContainer .blocklyMenuItemHighlight {
   /* Remove background-color inheritance */
   background-color: transparent; /* Keep transparent background */
 }
 
 /* Style for images in menu items and in the field */
 .blocklyFieldGridDropdownMenuItem, .blocklyFieldGridDropdownImage {
   max-width: 100% !important;
   max-height: 100% !important;
   object-fit: contain !important;
   margin: 0 !important; /* Ensure no external margin affects centering */
   display: block !important;
 }
`);
