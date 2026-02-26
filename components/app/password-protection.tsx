'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface PasswordProtectionProps {
  children: ReactNode;
}

export function PasswordProtection({ children }: PasswordProtectionProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const requiredPassword = process.env.NEXT_PUBLIC_ACCESS_PASSWORD;

  useEffect(() => {
    // 检查是否已经验证过（使用 sessionStorage）
    const authenticated = sessionStorage.getItem('voice_room_authenticated');
    if (authenticated === 'true') {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!requiredPassword) {
      setIsAuthenticated(true);
      return;
    }

    if (password === requiredPassword) {
      sessionStorage.setItem('voice_room_authenticated', 'true');
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('密码错误，请重试');
      setPassword('');
    }
  };

  // 加载中状态
  if (isLoading) {
    return null;
  }

  // 如果没有设置密码，直接显示内容
  if (!requiredPassword) {
    return <>{children}</>;
  }

  // 已验证，显示内容
  if (isAuthenticated) {
    return <>{children}</>;
  }

  // 显示密码输入页面
  return (
    <div className="flex min-h-svh items-center justify-center bg-background">
      <div className="w-full max-w-md space-y-6 p-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">Voice Room</h1>
          <p className="text-muted-foreground">请输入访问密码</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Input
              type="password"
              placeholder="输入密码"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              className="h-12"
              autoFocus
            />
            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}
          </div>

          <Button type="submit" className="h-12 w-full" size="lg">
            进入
          </Button>
        </form>
      </div>
    </div>
  );
}
