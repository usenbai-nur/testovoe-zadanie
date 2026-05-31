"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  Button, Text, Title, Stack, Group, ThemeIcon, SimpleGrid, Box
} from "@mantine/core";
import {
  IconBook, IconUsers, IconCertificate, IconChartBar, IconArrowRight
} from "@tabler/icons-react";

const features = [
  { icon: IconBook, title: "Управление курсами", desc: "Создавайте и управляйте курсами в едином каталоге" },
  { icon: IconUsers, title: "Управление сотрудниками", desc: "Структурируйте сотрудников по отделам и должностям" },
  { icon: IconCertificate, title: "Сертификаты", desc: "Отслеживайте сертификаты и сроки их действия" },
  { icon: IconChartBar, title: "Аналитика", desc: "Актуальные данные по обучению в реальном времени" },
];

export default function Home() {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") router.push("/dashboard");
  }, [status, router]);

  return (
    <Box style={{ minHeight: "100vh", background: "#f8fafc" }}>
      {/* Navbar */}
      <Box style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "0 40px" }}>
        <Group justify="space-between" h={64}>
          <Title order={3} c="blue.7">Sana LMS</Title>
          <Button variant="filled" onClick={() => signIn("keycloak")}>
            Войти
          </Button>
        </Group>
      </Box>

      {/* Hero */}
      <Box style={{ background: "linear-gradient(135deg, #1a56db 0%, #1e40af 100%)", padding: "80px 40px", textAlign: "center" }}>
        <Stack align="center" gap="lg">
          <Title order={1} c="white" style={{ fontSize: 48, maxWidth: 700 }}>
            Управляйте обучением сотрудников в одной системе
          </Title>
          <Text c="blue.2" size="lg" style={{ maxWidth: 500 }}>
            Курсы, заявки, сертификаты и бюджет — всё в единой платформе для HR и корпоративного обучения.
          </Text>
          <Group mt="md">
            <Button
              size="lg"
              color="white"
              c="blue.7"
              onClick={() => signIn("keycloak")}
              rightSection={<IconArrowRight size={18} />}
            >
              Войти в систему
            </Button>
          </Group>
        </Stack>
      </Box>

      {/* Features */}
      <Box style={{ padding: "60px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <Title order={2} ta="center" mb={40} c="gray.8">
          Все процессы обучения — в одной системе
        </Title>
        <SimpleGrid cols={4} spacing="xl">
          {features.map((f) => (
            <Box
              key={f.title}
              style={{ background: "#fff", borderRadius: 12, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}
            >
              <ThemeIcon size={48} radius="md" mb={12} color="blue">
                <f.icon size={24} />
              </ThemeIcon>
              <Text fw={600} mb={6}>{f.title}</Text>
              <Text size="sm" c="dimmed">{f.desc}</Text>
            </Box>
          ))}
        </SimpleGrid>
      </Box>

      {/* Stats */}
      <Box style={{ background: "#1a56db", padding: "40px" }}>
        <SimpleGrid cols={3} style={{ maxWidth: 800, margin: "0 auto" }}>
          {[
            { value: "40%", label: "Снижение административных расходов" },
            { value: "100%", label: "Уровень соответствия требованиям" },
            { value: "20%", label: "Оптимизация бюджета" },
          ].map((s) => (
            <Stack key={s.label} align="center" gap={4}>
              <Title order={1} c="white">{s.value}</Title>
              <Text c="blue.2" ta="center" size="sm">{s.label}</Text>
            </Stack>
          ))}
        </SimpleGrid>
      </Box>

      {/* Footer */}
      <Box style={{ background: "#1e293b", padding: "24px 40px" }}>
        <Group justify="space-between">
          <Text c="gray.5" size="sm">© 2024 Sana LMS. Платформа корпоративного обучения.</Text>
          <Group gap="lg">
            <Text c="gray.5" size="sm" style={{ cursor: "pointer" }}>Политика конфиденциальности</Text>
            <Text c="gray.5" size="sm" style={{ cursor: "pointer" }}>Контакты</Text>
          </Group>
        </Group>
      </Box>
    </Box>
  );
}