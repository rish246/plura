import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { pricingCards } from "@/lib/constant";
import clsx from "clsx";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const PluraSite = () => {
    return (
        <div className="w-full h-full flex justify-center items-center flex-col relative pt-36">
            <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
            <p className="text-center text-xl mt-4">Run your agent from here</p>
            <section className="bg-gradient-to-r from-brand-500 to-brand-200 text-transparent bg-clip-text mt-10 ">
                <h1 className="text-9xl font-bold text-center md:text-[300px]">
                    Plura
                </h1>
            </section>
            {/* The Preview Image */}
            <section className="md:mt-[-70px] flex justify-center items-center relative">
                <Image
                    src={"/assets/preview.png"}
                    alt={"Plura Preview"}
                    width={1200}
                    height={1200}
                    className="rounded-tl-2xl rounded-tr-2xl border-2 border-muted"
                />

                <div className="bottom-0 top-[50%] bg-gradient-to-t dark:from-red left-0 right-0 absoluate z-10"></div>
            </section>

            {/* Chose what fits you right section... */}
            <section className="flex justify-center items-center flex-col gap-4 mt-10 md:mt-20">
                <h2 className="text-4xl md:text-6xl text-center">
                    Chose what fits you right
                </h2>
                <p className="text-center text-md md:text-xl text-muted-foreground">
                    Our Straightforward pricing plans are tailored to meet your
                    needs!! if {"you're "} not <br />
                    ready to commit, you can get started for free!!
                </p>
                {/* Render out the cards from /constants */}

                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {pricingCards.map((card) => (
                        <Card
                            key={card.title}
                            className={clsx(
                                "w-[300px] flex flex-col justify-between z-30",
                                {
                                    "border-2 border-primary":
                                        card.title === "Unlimited Saas",
                                }
                            )}
                        >
                            <CardHeader>
                                <CardTitle
                                    className={clsx("text-4xl", {
                                        "text-muted-foreground":
                                            card.title !== "Unlimited Saas",
                                    })}
                                >
                                    {card.title}
                                </CardTitle>
                                <CardDescription className="text-xl">
                                    {card.description}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <span className="text-4xl font-bold">
                                    {card.price}
                                </span>
                                <span className="text-muted-foreground">
                                    / month
                                </span>
                            </CardContent>
                            <CardFooter className="flex flex-col items-start gap-4 ">
                                <div>
                                    {card.features.map((feature) => (
                                        <div
                                            key={feature}
                                            className="flex gap-2 items-center"
                                        >
                                            <Check className="text-muted-foreground" />
                                            <p>{feature}</p>
                                        </div>
                                    ))}
                                </div>
                                <Link
                                    href={`/agency?plan=${card.priceId}`}
                                    className={clsx(
                                        "w-full text-center bg-primary p-2 rounded-md",
                                        {
                                            "!bg-muted-foreground":
                                                card.title !== "Unlimited Saas",
                                        }
                                    )}
                                >
                                    Get Started
                                </Link>
                            </CardFooter>
                        </Card>
                    ))}
                </section>
            </section>
        </div>
    );
};

export default PluraSite;
