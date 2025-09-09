
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import MailAndPasswordAuth from './components/mail-and-password-auth'

const NormalForm = () => {
    const router = useRouter()
    return (
        <div className='mx-auto mt-8 w-full'>
            <div className='mx-auto w-full'>
                <h2 className='text-2xl text-gray-800'>
                    分享知识，感动你我 🤝
                </h2>
                <p className='text-1xl text-gray-700 mt-2'>
                    今天打算写点什么呢？🧐
                </p>
            </div>
            <div className="relative mt-6">
                <MailAndPasswordAuth />

                <div className="system-xs-regular mt-2 block w-full text-text-tertiary">
                    登录即表示您同意我们的&nbsp;
                    <Link
                        className='system-xs-medium text-text-secondary hover:underline'
                        target='_blank'
                        rel='noopener noreferrer'
                        href='https://dify.ai/terms'
                    >
                    服务条款
                    </Link>
                    &nbsp;和&nbsp;
                    <Link
                        className='system-xs-medium text-text-secondary hover:underline'
                        target='_blank'
                        rel='noopener noreferrer'
                        href='https://dify.ai/privacy'
                    >
                    隐私政策
                    </Link>
                </div>

            </div>
        </div>
    )
}

export default NormalForm;