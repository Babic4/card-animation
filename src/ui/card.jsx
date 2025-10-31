import {
  Battery,
  Blocks,
  Bean,
  Bubbles,
  Rabbit,
  TreePine,
  Snowflake,
  Pyramid,
  Package,
} from 'lucide-react'

const iconsMap = {
  battery: <Battery />,
  blocks: <Blocks />,
  bean: <Bean />,
  bubbles: <Bubbles />,
  rabbit: <Rabbit />,
  'tree-pine': <TreePine />,
  snowflake: <Snowflake />,
  pyramid: <Pyramid />,
  package: <Package />,
}

export const Card = ({ card }) => {
  return (
    <div className='relative z-10 rounded-lg bg-gray-50 p-4 transition duration-200 hover:bg-transparent md:p-5 dark:bg-neutral-800 text-start'>
      <div className='flex items-center gap-2 text-(--primary)'>
        {iconsMap[card.icon]}
      </div>
      <h3 className='mt-4 mb-2 text-lg font-medium'>{card.title}</h3>
      <p className='text-gray-400'>{card.message}</p>
    </div>
  )
}
