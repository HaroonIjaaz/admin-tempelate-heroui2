'use client';
import ApiFunction from '../../../components/api/apiFuntions';
import { authApis, loginApi } from '../../../components/api/ApiRoutesFile';
import { useRouter } from 'next/navigation';
import { encryptData } from '../../../components/api/encrypted';
import Cookies from 'js-cookie';
import Image from 'next/image';
import { toast } from 'sonner';
import { handleError } from '../../../components/api/errorHandler';
import { EyeFilledIcon, EyeSlashFilledIcon } from '../../../components/icons/CustomSvgs';
import { Input } from '@heroui/input';
import { Button } from '@heroui/button';
import { Form } from '@heroui/form';
import { useState } from 'react';

export default function App() {
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(null);
  const [errors, setErrors] = useState({});

  const [loading, setLoading] = useState(false);
  const { post } = ApiFunction();
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);

  const onSubmit = async (data) => {
    setLoading(true);

    await post(authApis?.login, data)
      .then(async (result) => {
        if (result) {
          if (result?.data?.user?.type === 'admin') {
            const now = new Date();
            const lastLoginTime = now.toTimeString().split(' ')[0]; // Returns "HH:mm:ss"
            const userEncrypt = encryptData({
              ...result?.data?.user,
              lastLoginTime: lastLoginTime,
            });

            Cookies.set('userData-kostkord-admin', userEncrypt);

            // Access Token
            const token = result?.data?.token;
            if (token) {
              Cookies.set('token-kostkord-admin', encryptData(token));
            }

            // Refresh Token
            const refreshToken = result?.data?.refreshToken;
            if (refreshToken) {
              Cookies.set('refreshToken-kostkord-admin', encryptData(refreshToken));
            }

            router.push('/dashboard');
            toast.success('Login Successfully');
            // window.location.reload();
          } else {
            toast.info('Only Admin Access the Dashboard');
          }
        }
      })
      .catch((err) => {
        handleError(err);
        console.error('err :>> ', err?.response?.data?.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="w-full select-none min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2  dark:bg-[#161616] h-full">
        <div className="min-h-screen py-4  max-w-[600px] mx-auto flex justify-center items-center flex-col  px-4    w-full">
          <div className="w-full">
            <div className="mb-4">
              <img src={'ad'} alt="logo" className="h-20 " />
            </div>
            <div className="mb-9">
              <h1 className="urbanist_semibold text-3xl">Welcome back 👋</h1>
              <p className="urbanist_light">Please enter your email & password to sign in.</p>
            </div>
            <div>
              <Form
                className="w-full justify-center items-center space-y-4"
                validationErrors={errors}
                onReset={() => setSubmitted(null)}
                onSubmit={onSubmit}
              >
                <div className="flex flex-col gap-4 w-full ">
                  <Input
                    isRequired
                    label="Email"
                    className=""
                    labelPlacement="outside"
                    variant={'faded'}
                    name="email"
                    placeholder="xyz@gmail.com"
                    type="email"
                    classNames={{
                      inputWrapper: 'border-1 border-default-200 dark:border-default-100',
                      input: 'focus:outline-none border-none outline-none',
                    }}
                  />
                  <Input
                    isRequired
                    type={isVisible ? 'text' : 'password'}
                    label="Password"
                    labelPlacement="outside"
                    name="password"
                    placeholder="Enter your password"
                    variant={'faded'}
                    endContent={
                      <button
                        aria-label="toggle password visibility"
                        className="focus:outline-none"
                        type="button"
                        onClick={toggleVisibility}
                      >
                        {isVisible ? (
                          <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                        ) : (
                          <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                        )}
                      </button>
                    }
                    value={password}
                    onValueChange={setPassword}
                    classNames={{
                      inputWrapper: 'border-1 border-default-200 dark:border-default-100',
                      input: 'focus:outline-none border-none outline-none',
                    }}
                  />

                  <div className="flex gap-4">
                    <Button
                      isLoading={loading}
                      className="w-full dark:bg-primary bg-main mt-3 text-white poppins_medium h-12"
                      type="submit"
                    >
                      Log In
                    </Button>
                  </div>
                </div>
              </Form>
            </div>
          </div>
        </div>
        <div className="md:flex h-full bg-main flex-col justify-center min-h-screen items-center hidden login-bg bg">
          <div>
            <Image src={''} alt="Logo" className="h-36 w-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}
