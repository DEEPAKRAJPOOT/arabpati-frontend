import { cardC, cardK, cardL, cardU, cardY } from '@/assets/png';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';
import React from 'react';
import { CARDS } from '../../constant';

const Card = () => {
    return (
        <div>
            <div className="flex justify-between text-white my-4 font-bold">
                <p>Complete Words:</p>
                <div>
                    Bonus Pool : 2000 SC
                </div>
            </div>

            <div className="grid grid-cols-5 gap-3">
                <Image src={cardL} alt="card L" width={83} height={113} />
                <Image src={cardU} alt="card U" width={83} height={113} />
                <Image src={cardC} alt="card C" width={83} height={113} />
                <Image src={cardK} alt="card K" width={83} height={113} />
                <Image src={cardY} alt="card Y" width={83} height={113} />
            </div>
            <Carousel className="relative max-w-[350] mx-auto">
                <CarouselContent className="flex  snap-x snap-mandatory gap-4">
                    {CARDS.map((card) => (
                        <CarouselItem
                            key={card.id}
                            className="p-2 overflow-hidden flex justify-center"
                        >
                            <Image
                                src={card.imageUrl}
                                alt={card.alt}
                                width={188}
                                height={272}
                                className="object-cover rounded-lg"
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>

                <CarouselPrevious className="absolute -left-8 top-1/2 transform -translate-y-1/2 bg-transparent opacity-30 hover:opacity-100 hover:bg-transparent" />
                <CarouselNext className="absolute -right-8 top-1/2 transform -translate-y-1/2 bg-transparent opacity-30 hover:opacity-100 hover:bg-transparent" />

            </Carousel>
            <div className="flex justify-between text-white my-4 font-bold">
                <p>Duration:2024.11.25-2024.12.02</p>
                <div>
                    Status:Active
                </div>
            </div>
            <div className=" rounded-lg p-6 border border-dotted border-white text-[rgb(var(--lb-blue-200))]  text-xs shadow-lg">
                <h2 className="text-base font-bold mb-1">Game Rule:</h2>

                <ol className="text-sm">
                    <li>
                        <p className="font-">1. What are the benefits of collecting the letter cards</p>
                        <ul className="list-disc list-inside pl-4">
                            <li>Once the word "LUCKY" is spelled, you will get a share of the bonus pool!</li>
                            <li>
                                VIP has the privilege of tripling the bonus again.
                                <span className="italic">(Privilege factor may change)</span>
                            </li>
                        </ul>
                        <p className="ml-4">
                            Eg: You spell out 3 words, the total number of words spelled out in this period is 3000 words, and the bonus pool is 2000 SC. You will get:
                        </p>
                        <p className="ml-4 rounded ">
                            2000SC × (3/3000) = 2SC
                            If you are VIP, stacking privileges, you can get: 2SC × 3 = 6SC
                        </p>
                    </li>
                    <li>
                        <p className="font-semibold">2. Where to get letter cards</p>
                        <p className="ml-4">
                            Letter cards come from chest. You can get treasure chests by purchasing GC in the store, logging in daily, or being active in the chatroom.
                        </p>
                    </li>
                    <li>
                        <p className="font-semibold">3. Card Collecting Activity Period</p>
                        <ul className="list-disc list-inside pl-4 ">
                            <li>Each activity lasts for 1 week, from Monday to Sunday</li>
                            <li>The rewards are settled on Monday morning</li>
                            <li>Letter cards are cleared, then start the next round of activity</li>
                        </ul>
                    </li>
                </ol>
            </div>

        </div>
    );
};

export default Card;
