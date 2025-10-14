import { useRef } from 'react';

import { ChevronDown, ChevronRight } from 'lucide-react';

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

import { getButtonClasses, getTextClasses } from '@/utils/colorUtils';

import { cn } from '@/lib/utils';

import { toast } from 'sonner';

// Helper function to check if a category has subcategories
const hasSubcategories = (category: any) => {
	if (!category) return false;

	// Check if contents exists, is an array with items, and those items have the kind property for subcategories
	return Boolean(
		category.contents &&
			Array.isArray(category.contents) &&
			category.contents.length > 0 &&
			// Check for proper subcategories (not just blocks)
			category.contents.some(
				(item: any) =>
					item != null &&
					(item.kind === 'category' ||
						(item.contents && Array.isArray(item.contents) && item.contents.length > 0)),
			),
	);
};

export const CategoryItem = ({
	category,
	depth = 0,
	onSelect,
	workspaceType,
	expandedCategories,
	toggleCategory,
}: ForthBlockly.CategoryItemProps) => {
	// Extract properties with defaults for missing values
	const { name = 'Unnamed', icon: Icon, categoryColor, contents = [], visible } = category || {};

	// Reference to the subcategories container for height animation
	const subCategoriesRef = useRef<HTMLDivElement>(null);

	if (!visible) return null;

	// Handle case when category is completely undefined
	if (!category || !name) return null;

	const categoryKey = `${workspaceType}-${name}`;
	const isExpanded = expandedCategories[categoryKey] ?? false;
	const hasChildren = hasSubcategories(category);

	// Skip Search category
	if (name === 'Search') return null;

	// Default icon if none provided
	const IconComponent =
		Icon || (() => <div className="w-6 h-6 rounded-full bg-secondary/80"></div>);

	// Main parent category layout - Now arranged vertically
	return (
		<div className="w-full mb-2 mt-1">
			<div className="relative flex flex-col items-center">
				{/* Main category button with icon */}
				<div
					className={cn(
						'flex flex-col items-center w-full transition-all duration-300 py-1 rounded-lg',
						'hover:bg-secondary/40 cursor-pointer group',
						isExpanded && hasChildren && 'bg-secondary/30 shadow-sm',
						hasChildren && 'pb-2.0', // Extra padding at bottom for categories with children
					)}
				>
					{/* Main button that selects the category in Blockly */}
					<div
						className="flex flex-col items-center gap-1 w-full relative"
						onClick={() => {
							if (name === 'Gadgets' && (!contents || contents.length === 0)) {
								toast.info('Please select ports on design to get started with Gadgets');
								return;
							}
							onSelect(name);
							// Only toggle on click if it has children
							if (hasChildren) {
								toggleCategory(categoryKey);
							}
						}}
						onKeyDown={(e) => {
							if (e.key === 'Enter' || e.key === ' ') {
								if (name === 'Gadgets' && (!contents || contents.length === 0)) {
									toast.info('Please select ports on design to get started with Gadgets');
									return;
								}
								onSelect(name);
								if (hasChildren) toggleCategory(categoryKey);
							}
						}}
						role="button"
						tabIndex={0}
					>
						<Tooltip>
							<TooltipTrigger asChild>
								<div
									className={cn(
										'w-11 h-11 rounded-md border flex items-center justify-center shrink-0',
										'transition-all duration-300 group-hover:shadow-lg',
										'relative overflow-hidden',
										getButtonClasses(categoryColor),
										getTextClasses(categoryColor),
										'after:absolute after:inset-0 after:bg-white/0 after:group-hover:bg-white/10',
										'after:transition-all after:duration-300 after:rounded-md',
									)}
								>
									<div className="transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
										<IconComponent className="h-6 w-6" strokeWidth={1.5} />
									</div>
								</div>
							</TooltipTrigger>
							<TooltipContent side="right">
								<p>{name}</p>
							</TooltipContent>
						</Tooltip>

						{/* Name text with wrap and limited width */}
						<div className="w-full min-h-[1.25rem] max-h-[2.5rem] px-1 flex items-center justify-center">
							<p className="text-xs font-medium text-center break-words hyphens-auto max-w-[4.5rem] transition-all duration-300 group-hover:font-semibold">
								{name}
							</p>
						</div>

						{/* Simplified expand/collapse button */}
						{hasChildren && (
							<button
								aria-label={isExpanded ? 'Collapse category' : 'Expand category'}
								className={cn(
									'absolute top-1/2 right-[8px] -translate-y-1/2 w-5 h-5 rounded-sm',
									'flex justify-center items-center',
									'bg-background/50 backdrop-blur-sm',
									'text-foreground/60 z-10 cursor-pointer',
									'transition-all duration-300',
									'hover:text-foreground/90',
								)}
								onClick={(e) => {
									e.stopPropagation(); // Prevent triggering the parent's onClick
									toggleCategory(categoryKey);
								}}
								onKeyDown={(e) => {
									if (e.key === 'Enter' || e.key === ' ') {
										toggleCategory(categoryKey);
									}
								}}
								type="button"
							>
								{isExpanded ? (
									<ChevronDown className="h-3 w-3" />
								) : (
									<ChevronRight className="h-3 w-3" />
								)}
							</button>
						)}
					</div>
				</div>

				{/* Subcategories container with enhanced animation */}
				{hasChildren && (
					<div
						className={cn(
							'w-full overflow-hidden transition-all duration-500 ease-in-out transform',
							isExpanded ? 'max-h-[500px] opacity-100 mt-1.5' : 'max-h-0 opacity-0 mt-0',
						)}
						ref={subCategoriesRef}
						style={{
							transitionTimingFunction: isExpanded
								? 'cubic-bezier(0.4, 0, 0.2, 1)'
								: 'cubic-bezier(0.8, 0, 0.2, 1)',
						}}
					>
						<div
							className={cn(
								'pl-2 ml-1 border-l border-secondary/40 space-y-1',
								'transition-all duration-500',
								isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3',
							)}
						>
							{contents?.map((subCat: any, idx: number) => (
								<div
									className={cn(
										'transition-all duration-300 ease-out',
										'transform',
										isExpanded ? `translate-y-0 opacity-100` : `-translate-y-${idx + 1} opacity-0`,
									)}
									key={`${workspaceType}-${name}-${subCat?.name || idx}-${idx}`}
									style={{
										transitionDelay: isExpanded ? `${idx * 50}ms` : '0ms',
									}}
								>
									<div className="flex items-start group/subcat hover:bg-secondary/20 rounded-md py-0.5 pl-1 transition-all duration-300">
										<div className="w-1 h-1 rounded-full bg-secondary/70 mr-1.5 mt-1.5 group-hover/subcat:scale-125 group-hover/subcat:bg-secondary transition-all duration-300"></div>
										<div className="flex-1 min-w-0 max-w-full">
											<CategoryItem
												category={subCat}
												depth={depth + 1}
												expandedCategories={expandedCategories}
												onSelect={onSelect}
												toggleCategory={toggleCategory}
												workspaceType={workspaceType}
											/>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>
				)}
			</div>
		</div>
	);
};
