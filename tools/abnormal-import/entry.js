import MsgReader from '@kenjiuno/msgreader';
import PostalMime from 'postal-mime';
import {unzipSync,strFromU8} from 'fflate';
window.AbnormalParsers={MsgReader,PostalMime,unzipSync,strFromU8};
