# Estágio 1: Build da aplicação com Maven e Java 25
FROM eclipse-temurin:25-jdk AS builder
WORKDIR /app

# Copia arquivos de configuração do Maven
COPY pom.xml .
COPY mvnw .
COPY .mvn .mvn
RUN chmod +x mvnw

# Baixa dependências (camada de cache para builds mais rápidos)
RUN ./mvnw dependency:go-offline -DskipTests

# Copia o código-fonte e compila
COPY src src
RUN ./mvnw clean package -DskipTests

# Estágio 2: Imagem de runtime
FROM eclipse-temurin:25-jdk
WORKDIR /app

# Copia o JAR gerado no estágio anterior
COPY --from=builder /app/target/*.jar app.jar

# Porta definida pelo Render via variável de ambiente PORT
EXPOSE 8080
ENV PORT=8080

# Inicializa a aplicação. O Spring Boot lê server.port=${PORT:8080}
# do application.properties, que usa a variável de ambiente PORT.
ENTRYPOINT ["java", "-jar", "app.jar"]
