import { useParams } from 'react-router'
import { useEffect, useState } from 'react'

export default function ContractView () {
  const { contractName } = useParams()
  const [htmlContent, setHtmlContent] = useState<string>('')

  useEffect(() => {
    if (!contractName) return
    // 动态加载对应的html文件
    fetch(`/html/${contractName}.html`)
      .then(res => {
        if (!res.ok) throw new Error('未找到对应协议文件')
        return res.text()
      })
      .then(setHtmlContent)
      .catch(() => setHtmlContent('<div style="text-align:center;padding:40px 0;">未找到对应协议文件</div>'))
  }, [contractName])

  return (
    <div className='min-h-screen bg-[#F7F7F7]'>
      <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    </div>
  )
}
