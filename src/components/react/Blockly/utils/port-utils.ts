import { type Block, FieldDropdown } from 'blockly';

import { ALL_PORTS, FRAME_SETUP_TYPE, type PORT_NAMES } from '@forth-blockly/blocks/setup';

import { $frameWorkspaceRef } from '@forth-state';

export type PortOption = [string, string];
export type MenuGeneratorFn = () => PortOption[];
export type PortName = (typeof PORT_NAMES)[keyof typeof PORT_NAMES];

export class PortUtils {
	private static instance: PortUtils | null = null;
	private readonly defaultOption: PortOption = ['', ''];

	private constructor() {}

	public static getInstance(): PortUtils {
		if (!PortUtils.instance) {
			PortUtils.instance = new PortUtils();
		}
		return PortUtils.instance;
	}

	private getFrameSetupBlock(): Block | null {
		const frameWorkspace = $frameWorkspaceRef.get();
		if (!frameWorkspace) {
			return null;
		}

		const blocks = frameWorkspace.getBlocksByType(FRAME_SETUP_TYPE);
		if (blocks.length === 0) {
			return null;
		}

		return blocks[0];
	}

	public getPortOptions(portName: PortName): MenuGeneratorFn {
		return () => {
			const frameSetupBlock = this.getFrameSetupBlock();
			if (!frameSetupBlock) {
				return [this.defaultOption];
			}

			const options: PortOption[] = [this.defaultOption];

			ALL_PORTS.forEach((port, index) => {
				try {
					const portValue = frameSetupBlock.getFieldValue(port);
					if (portValue === portName) {
						const portNumber = `P${index + 1}`;
						options.push([portNumber, portNumber]);
					}
				} catch (error) {
					console.error(`Error getting port value for ${port}:`, error);
				}
			});

			return options;
		};
	}

	public getFirstValidPort(portOptions: PortOption[]): PortOption | undefined {
		return portOptions.find(([value]) => value !== '');
	}

	public populateBlockPort(block: Block, portName: PortName, fieldName: string): void {
		const portOptions = this.getPortOptions(portName)();
		const firstValidPort = this.getFirstValidPort(portOptions);

		if (firstValidPort) {
			try {
				block.setFieldValue(firstValidPort[0], fieldName);
			} catch (error) {
				console.error(`Error setting field value for ${fieldName}:`, error);
			}
		}
	}

	public createPortDropdown(portName: PortName): FieldDropdown {
		return new FieldDropdown(this.getPortOptions(portName));
	}

	public getAllPorts(): string[] {
		return ALL_PORTS;
	}
}
