import Image from 'next/image';

export default function Projects() {
	return (
		<section id="projects" className="space-y-6">
			<h3 className="text-sm uppercase tracking-wide font-medium text-zinc-500 dark:text-zinc-300">projects</h3>
			<div className="flex flex-col space-y-8">
				<div className="flex flex-col md:flex-row gap-x-6 gap-y-2">
					<Image
						alt="image"
						src="/Project1.png"
						className="w-full md:w-3xs aspect-video rounded-3xl object-cover"
						width={800}
						height={500}
					/>
					<div className="w-full">
						<h4 className="font-medium text-zinc-800 dark:text-zinc-100 mb-2">Website Poliklinik</h4>
						<p className="text-sm text-zinc-500 dark:text-zinc-300 loading-relaxed">
							Website ini dibuat menggunakan PHP, HTML, dan CSS untuk mempermudah proses pendaftaran pasien, melihat daftar dokter, serta mengelola data poli dan pengguna.
							Melalui sistem ini, pasien dapat melakukan registrasi secara online, sementara admin dapat mengelola jadwal dokter, data pasien, serta informasi poli dengan lebih efisien.
							Desainnya yang sederhana, informatif, dan responsif membuat website ini mudah digunakan di berbagai perangkat.
						</p>
						<div className="flex items-center gap-x-2.5 mt-2">
							<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
								PHP
							</span>
							<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
								HTML
							</span>
							<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
								CSS
							</span>
						</div>
					</div>
				</div>

				<div className="flex flex-col md:flex-row gap-x-6 gap-y-2">
					<Image
						alt="personal website"
						src="/Project2.png"
						className="w-full md:w-3xs aspect-video rounded-3xl object-cover"
						width={800}
						height={500}
					/>
					<div className="w-full">
						<h4 className="font-medium text-zinc-800 dark:text-zinc-100 mb-2">Hotel Reservation Website</h4>
						<p className="text-sm text-zinc-500 dark:text-zinc-300 loading-relaxed">
							Website pemesanan hotel yang dibuat menggunakan PHP, CSS, HTML, dan JavaScript.
							Website ini memungkinkan pengguna untuk melihat daftar kamar, melakukan pemesanan, serta mengelola data reservasi dengan mudah.
							Didesain dengan tampilan yang modern, elegan, dan responsif, website ini memberikan pengalaman pengguna yang nyaman di berbagai perangkat.
						</p>
						<div className="flex items-center gap-x-2.5 mt-2">
							<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
								Php
							</span>
							<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
								Javascript
							</span>
							<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
								Css
							</span>
							<span className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs">
								Html
							</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
