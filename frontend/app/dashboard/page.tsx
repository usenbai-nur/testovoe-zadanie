"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useUserStore } from "@/lib/store";
import {
  Card, Title, Text, Button, Stack, Center,
  Loader, Badge, Group, Divider
} from "@mantine/core";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { setUserInfo, clearUserInfo } = useUserStore();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  const { data: backendData, isLoading } = useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const res = await fetch("http://localhost:8081/api/me", {
        headers: {
          Authorization: `Bearer ${session?.accessToken}`,
        },
      });
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setUserInfo(data);
      return data;
    },
    enabled: !!session?.accessToken,
  });

  if (status === "loading") return (
    <Center h="100vh">
      <Loader />
    </Center>
  );

  return (
    <Center h="100vh" bg="gray.1">
      <Card shadow="md" padding="xl" radius="md" w={450}>
        <Stack>
          <Group justify="space-between">
            <Title order={2}>Добро пожаловать!</Title>
            <Badge color="green">Онлайн</Badge>
          </Group>

          <Divider />

          <Stack gap="xs">
            <Text size="sm" c="dimmed">Email</Text>
            <Text fw={500}>{session?.user?.email}</Text>
          </Stack>

          <Stack gap="xs">
            <Text size="sm" c="dimmed">Имя</Text>
            <Text fw={500}>{session?.user?.name}</Text>
          </Stack>

          {isLoading && <Loader size="sm" />}

          {backendData && (
            <>
              <Divider label="Профиль (данные с сервера)" labelPosition="center" />
              <Stack gap="xs">
                <Text size="sm" c="dimmed">ID пользователя</Text>
                <Text fw={500} size="sm">{backendData.sub}</Text>
              </Stack>
              <Stack gap="xs">
                <Text size="sm" c="dimmed">Роль</Text>
                <Text fw={500} size="sm">
                  {backendData.realm_access?.roles?.join(", ") || "user"}
                </Text>
              </Stack>
            </>
          )}

          <Button
            fullWidth
            color="red"
            onClick={() => {
              clearUserInfo();
              signOut({ callbackUrl: "/" });
            }}
          >
            Выйти
          </Button>
        </Stack>
      </Card>
    </Center>
  );
}