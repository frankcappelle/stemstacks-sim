import { Blocks, BookOpen, Calendar, Code, Github, Info, Mail, Menu } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
//import { STEM_LOGO_DARK_THEME} from "@forth-blockly/blocks/setup/_images";
import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

import { ModeToggle } from '@/components/react/utils/ModeToggle';

import { STEM_LOGO } from '@forth-blockly/blocks/setup/_images';

const SITE_NAME = 'StemStacks';
const SITE_SHORT_NAME = 'SS';

export function PublicNavbar() {
	return (
		<header className="sticky top-0 flex h-16 items-center justify-between border-b bg-background px-4 md:px-6">
			<nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
				<a className="flex items-center gap-2 text-lg font-semibold" href="/">
					<img alt="Logo" className="h-9 w-9" src={STEM_LOGO} />
					<span className="sr-only">{SITE_NAME}</span>
					<p>{SITE_NAME}</p>
				</a>
				<a href="/blocks">
					<Button className="flex items-center gap-2" variant="ghost">
						<Blocks className="h-4 w-4" />
						Blocks Help
					</Button>
				</a>
				<a href="/guides">
					<Button className="flex items-center gap-2" variant="ghost">
						<BookOpen className="h-4 w-4" />
						Help Guides
					</Button>
				</a>
				<Dialog>
					<DialogTrigger asChild>
						<Button className="flex items-center gap-2" variant="ghost">
							<Info className="h-4 w-4" />
							About
						</Button>
					</DialogTrigger>
					<DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
						<DialogHeader>
							<DialogTitle className="flex items-center gap-3">
								<div className="p-2 rounded-lg bg-primary/10">
									<img alt="Logo" className="h-8 w-8" src={STEM_LOGO} />
								</div>
								<div>
									<h2 className="text-xl font-bold">About {SITE_NAME}</h2>
									<Badge className="mt-1" variant="secondary">
										v1.0.0
									</Badge>
								</div>
							</DialogTitle>
							<DialogDescription className="text-base mt-2">
								A powerful visual programming environment designed to make STEM education accessible
								and engaging through block-based coding.
							</DialogDescription>
						</DialogHeader>

						<div className="space-y-6 mt-6">
							{/* Development Team */}
							<div>
								<h4 className="font-semibold mb-4 text-lg flex items-center gap-2">
									<Code className="h-5 w-5" />
									Development Team
								</h4>
								<div className="grid gap-3">
									<div className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
										<div className="flex items-center gap-3">
											<div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
												<span className="font-semibold text-primary">FC</span>
											</div>
											<div>
												<p className="font-semibold">Frank Cappelle</p>
												<p className="text-sm text-muted-foreground">Lead Developer</p>
											</div>
										</div>
										<div className="flex gap-2">
											<Button asChild size="sm" variant="outline">
												<a href="mailto:frank.cappelle@gmail.com">
													<Mail className="h-4 w-4 mr-1" />
													Email
												</a>
											</Button>
										</div>
									</div>
									<div className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
										<div className="flex items-center gap-3">
											<div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
												<span className="font-semibold text-primary">MM</span>
											</div>
											<div>
												<p className="font-semibold">Murali M V P</p>
												<p className="text-sm text-muted-foreground">Core Developer</p>
											</div>
										</div>
										<div className="flex gap-2">
											<Button asChild size="sm" variant="outline">
												<a href="mailto:dev.mmv@gmail.com">
													<Mail className="h-4 w-4 mr-1" />
													Email
												</a>
											</Button>
										</div>
									</div>
								</div>
							</div>

							<Separator />

							{/* Technology Stack */}
							<div>
								<h4 className="font-semibold mb-4 text-lg">Technology Stack</h4>
								<div className="flex flex-wrap gap-2">
									<Badge variant="outline">React</Badge>
									<Badge variant="outline">TypeScript</Badge>
									<Badge variant="outline">Astro</Badge>
									<Badge variant="outline">Blockly</Badge>
									<Badge variant="outline">Tailwind CSS</Badge>
									<Badge variant="outline">Shadcn/ui</Badge>
									<Badge variant="outline">xterm</Badge>
								</div>
							</div>

							<Separator />

							{/* Project Information */}
							<div>
								<h4 className="font-semibold mb-4 text-lg">Project Information</h4>
								<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
									<div className="p-3 rounded-lg bg-muted/50">
										<div className="flex items-center gap-2 mb-1">
											<Calendar className="h-4 w-4 text-muted-foreground" />
											<span className="text-sm font-medium">Version</span>
										</div>
										<p className="font-semibold">1.0.0</p>
									</div>
									<div className="p-3 rounded-lg bg-muted/50">
										<div className="flex items-center gap-2 mb-1">
											<Github className="h-4 w-4 text-muted-foreground" />
											<span className="text-sm font-medium">License</span>
										</div>
										<p className="font-semibold">MIT</p>
									</div>
									<div className="p-3 rounded-lg bg-muted/50">
										<div className="flex items-center gap-2 mb-1">
											<Code className="h-4 w-4 text-muted-foreground" />
											<span className="text-sm font-medium">Build</span>
										</div>
										<p className="font-semibold">{new Date().toLocaleDateString()}</p>
									</div>
								</div>
							</div>

							<Separator />

							{/* Footer */}
							<div className="text-center space-y-2">
								<p className="text-sm text-muted-foreground">Built with ❤️ for STEM education</p>
								<p className="text-xs text-muted-foreground">
									© {new Date().getFullYear()} StemStacks. All rights reserved.
								</p>
							</div>
						</div>
					</DialogContent>
				</Dialog>
			</nav>
			<Sheet>
				<SheetTrigger asChild>
					<Button className="shrink-0 md:hidden" size="icon" variant="outline">
						<Menu className="h-5 w-5" />
						<span className="sr-only">Toggle navigation menu</span>
					</Button>
				</SheetTrigger>
				<SheetContent side="left">
					<nav className="grid gap-6 text-lg font-medium">
						<a className="flex items-center gap-2 text-lg font-semibold" href="/">
							<Blocks className="h-6 w-6" />
							<span className="sr-only">{SITE_NAME}</span>
							<p className="text-lg font-semibold">{SITE_SHORT_NAME}</p>
						</a>
						<a href="/blocks">
							<Button className="flex items-center gap-2 justify-start" variant="ghost">
								<Blocks className="h-5 w-5" />
								Blocks Help
							</Button>
						</a>
						<a href="/guides">
							<Button className="flex items-center gap-2 justify-start" variant="ghost">
								<BookOpen className="h-5 w-5" />
								Help Guides
							</Button>
						</a>
						<Dialog>
							<DialogTrigger asChild>
								<Button className="flex items-center gap-2 justify-start" variant="ghost">
									<Info className="h-5 w-5" />
									About
								</Button>
							</DialogTrigger>
							<DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
								<DialogHeader>
									<DialogTitle className="flex items-center gap-3">
										<div className="p-2 rounded-lg bg-primary/10">
											<img alt="Logo" className="h-8 w-8" src={STEM_LOGO} />
										</div>
										<div>
											<h2 className="text-xl font-bold">About {SITE_NAME}</h2>
											<Badge className="mt-1" variant="secondary">
												v1.0.0
											</Badge>
										</div>
									</DialogTitle>
									<DialogDescription className="text-base mt-2">
										A powerful visual programming environment designed to make STEM education
										accessible and engaging through block-based coding.
									</DialogDescription>
								</DialogHeader>

								<div className="space-y-6 mt-6">
									{/* Development Team */}
									<div>
										<h4 className="font-semibold mb-4 text-lg flex items-center gap-2">
											<Code className="h-5 w-5" />
											Development Team
										</h4>
										<div className="grid gap-3">
											<div className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
												<div className="flex items-center gap-3">
													<div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
														<span className="font-semibold text-primary">FC</span>
													</div>
													<div>
														<p className="font-semibold">Frank Cappelle</p>
														<p className="text-sm text-muted-foreground">Lead Developer</p>
													</div>
												</div>
												<div className="flex gap-2">
													<Button asChild size="sm" variant="outline">
														<a href="mailto:frank.cappelle@gmail.com">
															<Mail className="h-4 w-4 mr-1" />
															Email
														</a>
													</Button>
												</div>
											</div>
											<div className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
												<div className="flex items-center gap-3">
													<div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
														<span className="font-semibold text-primary">MM</span>
													</div>
													<div>
														<p className="font-semibold">Murali M V P</p>
														<p className="text-sm text-muted-foreground">Core Developer</p>
													</div>
												</div>
												<div className="flex gap-2">
													<Button asChild size="sm" variant="outline">
														<a href="mailto:dev.mmv@gmail.com">
															<Mail className="h-4 w-4 mr-1" />
															Email
														</a>
													</Button>
												</div>
											</div>
										</div>
									</div>

									<Separator />

									{/* Technology Stack */}
									<div>
										<h4 className="font-semibold mb-4 text-lg">Technology Stack</h4>
										<div className="flex flex-wrap gap-2">
											<Badge variant="outline">React</Badge>
											<Badge variant="outline">TypeScript</Badge>
											<Badge variant="outline">Astro</Badge>
											<Badge variant="outline">Blockly</Badge>
											<Badge variant="outline">Tailwind CSS</Badge>
											<Badge variant="outline">Shadcn/ui</Badge>
										</div>
									</div>

									<Separator />

									{/* Project Information */}
									<div>
										<h4 className="font-semibold mb-4 text-lg">Project Information</h4>
										<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
											<div className="p-3 rounded-lg bg-muted/50">
												<div className="flex items-center gap-2 mb-1">
													<Calendar className="h-4 w-4 text-muted-foreground" />
													<span className="text-sm font-medium">Version</span>
												</div>
												<p className="font-semibold">1.0.0</p>
											</div>
											<div className="p-3 rounded-lg bg-muted/50">
												<div className="flex items-center gap-2 mb-1">
													<Github className="h-4 w-4 text-muted-foreground" />
													<span className="text-sm font-medium">License</span>
												</div>
												<p className="font-semibold">MIT</p>
											</div>
											<div className="p-3 rounded-lg bg-muted/50">
												<div className="flex items-center gap-2 mb-1">
													<Code className="h-4 w-4 text-muted-foreground" />
													<span className="text-sm font-medium">Build</span>
												</div>
												<p className="font-semibold">{new Date().toLocaleDateString()}</p>
											</div>
										</div>
									</div>

									<Separator />

									{/* Footer */}
									<div className="text-center space-y-2">
										<p className="text-sm text-muted-foreground">Built with ❤️ for STEM education</p>
										<p className="text-xs text-muted-foreground">
											© {new Date().getFullYear()} StemStacks. All rights reserved.
										</p>
									</div>
								</div>
							</DialogContent>
						</Dialog>
					</nav>
				</SheetContent>
			</Sheet>
			<ModeToggle />
		</header>
	);
}
