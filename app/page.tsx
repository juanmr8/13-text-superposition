'use client';

import { useEffect, useMemo } from 'react';
import { motion, useAnimate } from 'framer-motion';

export default function Page() {
	const t = Array.from({ length: 20 }, (_, i) => i);

	return (
		<div className='font-display relative grid h-screen place-items-center text-[24vw] text-[#262626] bg-[#F3F3F3]'>
			{t.map(item => (
				<JitterText key={item} index={item} />
			))}
		</div>
	);
}

function JitterText({ index }: { index: number }) {
	const [scope, animate] = useAnimate();
	const isTopLayer = index === 19;
	const config = useMemo(
		() => ({
			baseOpacity: isTopLayer ? 0.95 : 0.1,
			opacityRange: isTopLayer ? 0.05 : 0,
			movementMultiplier: isTopLayer ? 0.2 : 2.5,
			duration: isTopLayer ? 0.15 : 0.1,
		}),
		[isTopLayer]
	);

	useEffect(() => {
		const runJitter = async () => {
			while (true) {
				const baseMovement = window.innerWidth * 0.004;
				const randomX =
					(Math.random() - 0.5) * baseMovement * config.movementMultiplier;
				const randomY =
					(Math.random() - 0.5) * baseMovement * config.movementMultiplier;
				const randomOpacity =
					config.baseOpacity + Math.random() * config.opacityRange;

				await animate(
					scope.current,
					{
						x: randomX,
						y: randomY,
						opacity: randomOpacity,
					},
					{
						duration: config.duration,
						ease: 'linear',
					}
				);
			}
		};
		runJitter();
	}, [animate, scope, config]);

	return (
		<motion.p ref={scope} className='absolute'>
			JITTER
		</motion.p>
	);
}
