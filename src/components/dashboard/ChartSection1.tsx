import React from "react";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import {
  CircleDollarSign,
  ClipboardList,
  EllipsisVertical,
  Package,
} from "lucide-react";
import { Button } from "../ui/button";
import { ChartConfig, ChartContainer } from "../ui/chart";
import { Label, PolarRadiusAxis, RadialBar, RadialBarChart } from "recharts";

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--accent)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

const chartData = [{ month: "january", desktop: 38, mobile: 62 }];

const ChartSection1 = () => {
  return (
    <section className=" grid grid-cols-[2fr_2fr_3fr] gap-5 ">
      <Card className=" w-full justify-between ">
        <CardHeader className=" flex justify-between items-center ">
          <div className=" flex gap-3 ">
            <CircleDollarSign />
            <p>Today&apos;s Sales</p>
          </div>
          <Button variant={"ghost"} size={"icon"} className=" -my-2 ">
            <EllipsisVertical />
          </Button>
        </CardHeader>
        <CardContent>
          <div className=" flex justify-between items-center ">
            <p className=" text-3xl font-medium ">$1,847.64</p>
            <div className=" text-right text-sm ">
              <p className=" text-primary font-medium ">+$125</p>
              <p className=" text-gray-400 ">vs yesterday</p>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <p className=" text-xs text-gray-400 ">
            Sales performance as of today. Updated hourly.
          </p>
        </CardFooter>
      </Card>
      <Card className=" w-full justify-between ">
        <CardHeader className=" flex justify-between items-center ">
          <div className=" flex gap-3 ">
            <Package />
            <p>Orders in Process</p>
          </div>
          <Button variant={"ghost"} size={"icon"} className=" -my-2 ">
            <EllipsisVertical />
          </Button>
        </CardHeader>
        <CardContent>
          <div className=" flex justify-between items-center ">
            <p className=" text-3xl font-medium ">21 Orders</p>
            <div className=" text-right text-sm ">
              <p className=" text-primary font-medium ">+2%</p>
              <p className=" text-gray-400 ">vs yesterday</p>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <p className=" text-xs text-gray-400 ">
            Awaiting shipment or confirmation.
          </p>
        </CardFooter>
      </Card>
      <Card className=" w-full ">
        <CardHeader className=" flex justify-between items-center ">
          <div className=" flex gap-3 ">
            <ClipboardList />
            <p>Monthly Goals</p>
          </div>
        </CardHeader>
        <CardContent>
          <div className=" grid grid-cols-4 gap-3 ">
            <div className=" self-end bg-gradient-to-r from-accent-dark/80 to-accent-dark p-2 rounded-md flex flex-col gap-0.5 ">
              <p className=" text-gray-400 ">Target</p>
              <p className=" text-xl ">$250,000</p>
            </div>
            <div className=" self-end bg-gradient-to-r from-accent-dark/80 to-accent-dark p-2 rounded-md flex flex-col gap-0.5 ">
              <p className=" text-gray-400 ">Achieved</p>
              <p className=" text-xl ">$150,000</p>
            </div>
            <div className="col-span-2">
              <div className=" h-[100px] ">
                <ChartContainer
                  config={chartConfig}
                  className="mx-auto aspect-square -translate-y-14 "
                >
                  <RadialBarChart
                    data={chartData}
                    endAngle={180}
                    innerRadius={80}
                    outerRadius={150}
                  >
                    {/* <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                          /> */}
                    <PolarRadiusAxis
                      tick={false}
                      tickLine={false}
                      axisLine={false}
                    >
                      <Label
                        content={({ viewBox }) => {
                          if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                            return (
                              <text
                                x={viewBox.cx}
                                y={viewBox.cy}
                                textAnchor="middle"
                              >
                                <tspan
                                  x={viewBox.cx}
                                  y={(viewBox.cy || 0) - 10}
                                  className="fill-foreground text-4xl font-bold"
                                >
                                  62%
                                </tspan>
                                {/* <tspan
                                        x={viewBox.cx}
                                        y={(viewBox.cy || 0) + 4}
                                        className="fill-muted-foreground"
                                      >
                                        Visitors
                                      </tspan> */}
                              </text>
                            );
                          }
                        }}
                      />
                    </PolarRadiusAxis>
                    <RadialBar
                      dataKey="desktop"
                      stackId="a"
                      cornerRadius={5}
                      fill="var(--color-desktop)"
                      className="stroke-transparent stroke-2"
                    />
                    <RadialBar
                      dataKey="mobile"
                      fill="var(--color-mobile)"
                      stackId="a"
                      cornerRadius={5}
                      className="stroke-transparent stroke-2"
                    />
                  </RadialBarChart>
                </ChartContainer>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default ChartSection1;
