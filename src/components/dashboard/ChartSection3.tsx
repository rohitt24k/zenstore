import React from "react";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import { SquareArrowOutUpRight, Star, WandSparkles } from "lucide-react";
import { Select, SelectTrigger, SelectValue } from "../ui/select";

const ChartSection3 = () => {
  return (
    <div className=" grid grid-cols-[3.5fr_3fr_2fr] gap-5 ">
      <Card className=" w-full justify-between ">
        <CardHeader className=" flex justify-between items-center -ml-1 ">
          <p className=" text-xl font-medium ">Budget Usage</p>
          <Button variant={"secondary"} size={"icon"}>
            <SquareArrowOutUpRight className=" text-gray-500" />
          </Button>
        </CardHeader>
        <CardContent className=" space-y-2 ">
          <div className=" space-y-2 ">
            <div className=" flex justify-between items-center ">
              <p className=" text-lg">Tokopedia Ads</p>
              <p className=" text-gray-700 ">
                $120,000 - <span className=" text-gray-400 ">(57%)</span>
              </p>
            </div>
            <div className=" bg-accent rounded-md overflow-hidden h-12 ">
              <div className=" bg-primary w-[57%] rounded-md h-full flex items-center px-3 ">
                <p className=" text-white text-xl ">$68,000</p>
              </div>
            </div>
          </div>
          <div className=" space-y-2 ">
            <div className=" flex justify-between items-center ">
              <p className=" text-lg">Shopee Ads</p>
              <p className=" text-gray-700 ">
                $140,000 - <span className=" text-gray-400 ">(65%)</span>
              </p>
            </div>
            <div className=" bg-accent rounded-md overflow-hidden h-12 ">
              <div className=" bg-primary w-[60%] rounded-md h-full flex items-center px-3 ">
                <p className=" text-white text-xl ">$91,000</p>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className=" py-4 ">
          <div className=" flex gap-5 items-center pl-3 ">
            <WandSparkles size={24} className=" text-primary shrink-0 " />
            <p className=" text-gray-600 ">
              Shopee ads is using 65% of its monthy budget, while Tokopedia Ads
              is at 57%. Adjust allocations or pause underperfroming campaigns
              to optimize return.
            </p>
          </div>
        </CardFooter>
      </Card>
      <Card className=" w-full justify-between h-fit ">
        <CardHeader className=" flex justify-between items-center -ml-1 ">
          <p className=" text-xl font-medium ">Customer Review</p>
          <div className=" flex gap-2 ">
            <Select>
              <SelectTrigger className=" !h-11 ">
                <SelectValue placeholder="Latest" />
              </SelectTrigger>
            </Select>
            <Button variant={"secondary"} size={"icon"}>
              <SquareArrowOutUpRight className=" text-gray-500" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className=" space-y-2 ">
          <div className=" flex flex-col gap-3 ">
            <ReviewCard
              name="Jhon Doe"
              onlineTime="5 minutes ago"
              starCount={5}
              description="This is a short description"
            />
            <ReviewCard
              name="Alisha Thompson"
              onlineTime="Yesterday"
              starCount={5}
              description="This is another short description"
            />
          </div>
        </CardContent>
      </Card>
      <Card className=" w-full justify-between h-fit ">
        <CardHeader className=" flex justify-between items-center -ml-1 ">
          <p className=" text-xl font-medium ">Low Stock Alert</p>

          <Button variant={"secondary"} size={"icon"}>
            <SquareArrowOutUpRight className=" text-gray-500" />
          </Button>
        </CardHeader>
        <CardContent className=" space-y-2 ">
          <div className=" flex gap-3 items-center ">
            <div className=" size-20 bg-accent rounded-md " />
            <div>
              <p>Wireless Earbuds Z5</p>
              <p className=" text-gray-400">EB-Z5-WH</p>
            </div>
          </div>
          <p className=" mt-3 text-gray-700 bg-accent p-3 rounded-md ">
            This product is running out fast. Consider restocking or setting up
            a promotion.
          </p>
        </CardContent>
        <CardFooter>
          <Button className=" w-full ">Restock Now</Button>
        </CardFooter>
      </Card>
    </div>
  );
};

interface IReviewCardProps {
  name: string;
  onlineTime: string;
  description: string;
  starCount: number;
}

const ReviewCard = (props: IReviewCardProps) => {
  const { name, onlineTime, description, starCount } = props;
  return (
    <div className=" bg-accent flex flex-col gap-3 rounded-md p-4 ">
      <div className=" flex items-center justify-between">
        <div className=" flex gap-2 items-center ">
          <div className=" w-8 h-8 bg-primary rounded-full " />
          <div>
            <p>{name}</p>
            <p className=" text-gray-400 ">{onlineTime}</p>
          </div>
        </div>
        <div className=" flex gap-0.5 items-center ">
          {Array.from({ length: starCount }).map((_, index) => (
            <Star
              key={index}
              size={20}
              className=" text-amber-400 "
              fill="var(--color-amber-400)"
            />
          ))}
        </div>
      </div>
      <div>
        <p>&quot;{description}&quot;</p>
      </div>
    </div>
  );
};

export default ChartSection3;
