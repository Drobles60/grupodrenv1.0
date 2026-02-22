# Contribuyendo a Grupo Odren

Gracias por tu interés en contribuir a este proyecto. Aquí encontrarás las directrices para contribuir.

## Cómo empezar

### 1. Clonar y configurar el repositorio

```bash
# Clonar el repositorio
git clone https://github.com/Drobles60/grupodrenv1.0.git
cd grupodrenv1.0

# Instalar dependencias
pnpm install

# Crear rama de feature
git checkout -b feature/mi-feature
```

### 2. Desarrollar

```bash
# Ejecutar servidor de desarrollo
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Guía de estilo

### TypeScript
- Siempre usa tipos explícitos
- Evita `any`
- Usa interfaces para tipos públicos

```typescript
// ✅ Bien
interface UserProps {
  name: string;
  age: number;
}

function User({ name, age }: UserProps) {
  return <div>{name}, {age}</div>;
}

// ❌ Evitar
function User(props: any) {
  return <div>{props.name}</div>;
}
```

### React
- Usa componentes funcionales
- Prefiere custom hooks para lógica reutilizable
- Usa `"use client"` en componentes que necesiten estado o eventos

```typescript
// ✅ Bien
"use client";

export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

// ❌ Evitar clases
export class Counter extends React.Component {
  // ...
}
```

### CSS/Tailwind
- Usa clases Tailwind CSS
- Evita CSS inline
- Usa `clsx` para clases condicionales

```typescript
// ✅ Bien
<div className={clsx("p-4", isActive && "bg-blue-500")}>Content</div>

// ❌ Evitar
<div style={{ padding: "1rem", backgroundColor: isActive ? "blue" : "" }}>
  Content
</div>
```

## Proceso de commit

Usamos mensajes de commit semánticos:

```
type(scope): descripción

feat(landing): añadir nueva sección de características
fix(admin): corregir error en tabla de contactos
docs(readme): actualizar instrucciones
style(components): formatear código
refactor(hooks): simplificar lógica
test(forms): añadir tests de validación
```

### Tipos de commit
- `feat`: Nueva característica
- `fix`: Corrección de bug
- `docs`: Documentación
- `style`: Cambios de formato
- `refactor`: Refactorización sin cambios funcionales
- `test`: Añadir tests
- `chore`: Cambios en configuración

## Antes de hacer push

1. **Compila el proyecto**
```bash
pnpm build
```

2. **Verifica que no hay errores de TypeScript**
```bash
# Los errores deben ser solo de IntelliSense, no del compilador
```

3. **Formatea el código** (si usas Prettier)
```bash
pnpm format
```

4. **Haz commit**
```bash
git add .
git commit -m "feat(component): descripción"
```

5. **Push a tu rama**
```bash
git push origin feature/mi-feature
```

## Pull Request

1. Abre un PR a la rama `main`
2. Describe claramente qué cambios hiciste y por qué
3. Enlaza issues relacionados con `Fixes #123`
4. Asegúrate de que:
   - El proyecto compila sin errores
   - Los cambios están bien documentados
   - Siguió las guías de estilo

### Plantilla de PR

```markdown
## Descripción
Breve descripción de los cambios

## Tipo de cambio
- [ ] Bug fix
- [ ] Nueva característica
- [ ] Breaking change
- [ ] Documentación

## Cambios
- Cambio 1
- Cambio 2

## Testing
Describe cómo probaste esto

## Screenshots (si aplica)
Añade screenshots o videos

## Checklist
- [ ] Mi código sigue el estilo del proyecto
- [ ] He documentado mis cambios
- [ ] No hay warnings en la consola
- [ ] El proyecto compila sin errores
```

## Estructura de ramas

```
main                          # Rama de producción
├── feature/nueva-pagina      # Nueva característica
├── fix/bug-contactos         # Corrección de bug
└── refactor/componentes      # Refactorización
```

## Preguntas o problemas

Si tienes dudas:
1. Abre una [Discussion](https://github.com/Drobles60/grupodrenv1.0/discussions)
2. O un [Issue](https://github.com/Drobles60/grupodrenv1.0/issues)

## Código de conducta

- Sé respetuoso con otros contribuidores
- Proporciona feedback constructivo
- Acepta críticas constructivas
- Enfócate en lo que es mejor para el proyecto

---

¡Gracias por contribuir! 🚀
