import React from "react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../ui/chart";
import { Select, SelectTrigger, SelectValue } from "../ui/select";
import { Calendar, SquareArrowOutUpRight } from "lucide-react";
import Heatmap from "../ui/Heatmap";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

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

const chartData = [
  { month: "20 June", mobile: 186 },
  { month: "21 June", mobile: 305 },
  { month: "22 June", mobile: 237 },
  { month: "23 June", mobile: 73 },
  { month: "24 June", mobile: 209 },
  { month: "25 June", mobile: 214 },
];

const ChartSection2 = () => {
  return (
    <div className=" grid grid-cols-[1fr_2fr] gap-5 ">
      <Card className=" w-full justify-between h-fit ">
        <CardHeader className=" flex justify-between items-center -ml-1 ">
          <p className=" text-xl font-medium ">Top Products</p>
          <div className=" flex gap-2 ">
            <Select>
              <SelectTrigger className=" !h-11 ">
                <SelectValue placeholder="Daily Sales" />
              </SelectTrigger>
            </Select>
            <Button variant={"secondary"} size={"icon"}>
              <SquareArrowOutUpRight className=" text-gray-500" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className=" space-y-2 mx-auto ">
          <Heatmap
            xAxis={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
            yAxis={[
              "Laptop",
              "Monitor",
              "Audio",
              "Phone",
              "Wearables",
              "Mouse",
            ]}
            data={[
              [1, 2, 4, 2, 3, 1, 1],
              [0, 5, 2, 4, 3, 4, 1],
              [1, 2, 3, 1, 2, 4, 2],
              [4, 3, 2, 3, 1, 2, 1],
              [2, 2, 4, 1, 1, 1, 1],
              [1, 2, 4, 2, 3, 1, 1],
            ]}
          />
        </CardContent>
      </Card>
      <Card className=" w-full justify-between ">
        <CardHeader className=" flex justify-between items-center -ml-1 ">
          <p className=" text-xl font-medium ">Ads Performance</p>
          <div className=" flex gap-2 ">
            <Select>
              <SelectTrigger className=" !h-11 ">
                <SelectValue placeholder="Daily" />
              </SelectTrigger>
            </Select>
            <Select>
              <SelectTrigger className=" !h-11 ">
                <SelectValue placeholder="Impressions" />
              </SelectTrigger>
            </Select>
            <Button variant={"secondary"} className=" text-gray-500 ">
              <Calendar size={20} />
              <span>20-27 June 2025</span>
            </Button>

            <Button variant={"secondary"} size={"icon"}>
              <SquareArrowOutUpRight className=" text-gray-500" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer className=" h-[250px] w-full" config={chartConfig}>
            <AreaChart
              accessibilityLayer
              data={chartData}
              margin={{
                left: 0,
                right: 12,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Area
                dataKey="mobile"
                type="natural"
                stroke="var(--primary)"
                strokeWidth={2}
                dot={false}
                fill="url(#chartColor)"
                fillOpacity={0.1}
              />
              <defs>
                <linearGradient id="chartColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={"#2dac5b"} />
                  <stop offset="95%" stopColor={"#ffffff"} />
                </linearGradient>
              </defs>
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChartSection2;
