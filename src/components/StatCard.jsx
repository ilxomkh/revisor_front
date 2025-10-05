import FrameIcon from '../assets/Frame.svg'
import Frame1Icon from '../assets/Frame-1.svg'
import Frame2Icon from '../assets/Frame-2.svg'
import Frame3Icon from '../assets/Frame-3.svg'

const StatCard = ({ iconIndex = 0, title, description }) => {
  const icons = [FrameIcon, Frame1Icon, Frame2Icon, Frame3Icon]
  
  return (
    <div className="p-6 flex items-center gap-4">
      <div className="flex-shrink-0">
        <img src={icons[iconIndex]} alt="Icon" className="w-12 h-12" />
      </div>
      
      <div className="flex-1">
        <h3 className="text-green-900 font-bold text-lg mb-1">
          {title}
        </h3>
        <p className="text-green-800 text-xs">
          {description}
        </p>
      </div>
    </div>
  )
}

export default StatCard

