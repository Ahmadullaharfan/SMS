import { Input } from './components/ui/input'
import {Button} from './components/ui/button'
import { ButtonGroup } from './components/ui/button-group'

import { HiOutlineDownload } from "react-icons/hi";
import { MdDelete } from "react-icons/md";
import { MdModeEdit } from "react-icons/md";
import { GoReply } from "react-icons/go";
import { CiFlag1 } from "react-icons/ci";
import { HeartIcon, MessageCircleIcon, Share2Icon } from "lucide-react"
import { ChevronDownIcon, GitForkIcon, StarIcon } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./components/ui/dropdown-menu"
import { MailIcon, UserPlusIcon } from "lucide-react"
import { Badge } from "./components/ui/badge";
import { Checkbox } from "./components/ui/checkbox";

import { ButtonGroupText } from "./components/ui/button-group";
import './App.css'
import { RecentDeals } from './pages/data-table';

function App() {

  return (
    <>
      <Button>Click Me</Button>
      <Input type='text' className='input'></Input>
      <div className="flex flex-col gap-4">
         <ButtonGroup>
           <Button size="sm" variant="outline" className='input'>
             <HeartIcon />
             Like
           </Button>
           <Button size="sm" variant="outline" className='input'>
             <MessageCircleIcon />
             Comment
           </Button>
           <Button size="sm" variant="outline" className='input'>
             <Share2Icon />
             Share
           </Button>
         </ButtonGroup>
         <ButtonGroup>
           <Button size="sm" variant="outline">
             <HeartIcon />
           </Button>
           <Button size="sm" variant="outline">
             <MessageCircleIcon />
           </Button>
           <Button size="sm" variant="outline">
             <Share2Icon />
           </Button>
         </ButtonGroup>
       </div>

      <ButtonGroup>
        <Button variant='outline' className='input'><HiOutlineDownload /> Download
        </Button>
        <Button variant='outline' className='input'><MdDelete /> Delete

        </Button>
        <Button variant='outline' className='input'><MdModeEdit /> Edit
        </Button>
        <Button variant='outline' className='input'><GoReply /> Reply
        </Button>
        <Button variant='outline' className='input'><CiFlag1 /> Report
        </Button>
      </ButtonGroup>


        <div className="flex flex-col gap-4">
          <ButtonGroup className='input'>
            <Button variant="outline">
              <GitForkIcon />
              Fork
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="px-2" variant="outline">
                  <ChevronDownIcon />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Create a fork</DropdownMenuItem>
                <DropdownMenuItem>View existing forks</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="outline">
              <StarIcon />
              Star
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="px-2" variant="outline">
                  <ChevronDownIcon />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Add to list</DropdownMenuItem>
                <DropdownMenuItem>View starred</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </ButtonGroup>
        </div>



        <div className="flex flex-col gap-4">
    <ButtonGroup className='input'>
      <Button className="relative" size="sm" variant="outline">
        <MailIcon />
        Messages
        <Badge
          className="-top-1 -right-1 absolute h-5 min-w-5 rounded-full px-1 text-xs"
          variant="destructive"
        >
          8
        </Badge>
      </Button>
    </ButtonGroup>
    <ButtonGroup>
      <Button size="sm" variant="outline">
        <UserPlusIcon />
        Follow
      </Button>
      <ButtonGroupText>2.4k followers</ButtonGroupText>
    </ButtonGroup>
    <ButtonGroup>
      <Button size="sm" variant="outline">
        <UserPlusIcon />
        Following
      </Button>
      <ButtonGroupText>2.4k</ButtonGroupText>
    </ButtonGroup>
  </div>

  Checkbox Example:
  <div className="flex items-center space-x-2">
    <Checkbox id="checkbox-1" />
    <label htmlFor="checkbox-1">I agree to the terms and conditions</label>
  </div>

  <RecentDeals />

    </>
  )
}

export default App;
