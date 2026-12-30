import type { MiniName } from '../icons';

/** start, end (minutes), scene, title, line, small icon. Change the day here. */
export type Slot = [number, number, string, string, string, MiniName];

export const DAY:Slot[]=[[1380,270,'work','Deep work','Laptop on. The moon is my manager.','deep'],[270,300,'wind','Lights out','Closing the laptop. Finally.','lights'],[300,510,'sleep','Sleeping','Do not disturb.','sleep'],
[510,520,'brush','Brushing','Two minutes. Maybe one.','brush'],[520,530,'bath','Shower','Singing is part of the process.','shower'],[530,540,'breakfast','Breakfast','Dosa, bread omelette, sweet lime.','food'],
[540,570,'commute','Off to office','Bag on. Half an hour to get there.','bag'],[570,780,'desk','At the office','Morning at the desk.','desk'],[780,840,'lunch','Lunch','Non-negotiable.','lunch'],[840,1080,'desk2','Back at the desk','The afternoon stretch.','desk'],
[1080,1140,'friends','With friends','The best part of the day.','friends'],[1140,1200,'home','Heading home','Bag on, the long way back.','bag'],
[1200,1260,'dinner','Dinner','Home food wins.','dinner'],[1260,1380,'phone','Reels time','Just one more reel.','phone']];
export const slot=(m:number):[Slot,number]=>{for(const d of DAY){const len=(d[1]-d[0]+1440)%1440,at=(m-d[0]+1440)%1440;if(at<len)return[d,at/len]}return[DAY[0],0]};
