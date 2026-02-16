package com.letrasvivas.store;

import com.letrasvivas.model.*;
import org.springframework.stereotype.Component;

import jakarta.annotation.PostConstruct;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Component
public class DataStore {

    private final Map<String, Excerpt> excerpts = new ConcurrentHashMap<>();
    private final Map<String, User> users = new ConcurrentHashMap<>();
    private final Map<String, List<Comment>> commentsByExcerpt = new ConcurrentHashMap<>();
    private final AtomicInteger excerptIdCounter = new AtomicInteger(7);
    private final AtomicInteger commentIdCounter = new AtomicInteger(10);
    private final AtomicInteger userIdCounter = new AtomicInteger(6);

    @PostConstruct
    public void init() {
        seedUsers();
        seedExcerpts();
        seedComments();
    }

    private void seedUsers() {
        users.put("u1", new User("u1", "Ana Martinez", "ana@correo.com", "AM", "lector", 12, 45, LocalDate.of(2025, 1, 10)));
        users.put("u2", new User("u2", "Diego Rendon", "diego@correo.com", "DR", "gestor", 28, 134, LocalDate.of(2025, 3, 15)));
        users.put("u3", new User("u3", "Maria Lopez", "maria@correo.com", "ML", "lector", 8, 23, LocalDate.of(2025, 5, 20)));
        users.put("u4", new User("u4", "Pedro Sanchez", "pedro@correo.com", "PS", "admin", 45, 210, LocalDate.of(2024, 12, 1)));
        users.put("u5", new User("u5", "Laura Garcia", "laura@correo.com", "LG", "lector", 3, 12, LocalDate.of(2025, 8, 5)));
    }

    private void seedExcerpts() {
        Excerpt e1 = new Excerpt();
        e1.setId("1");
        e1.setTitle("Cien anos de soledad - Capitulo 1");
        e1.setAuthor("Gabriel Garcia Marquez");
        e1.setText("Muchos anos despues, frente al peloton de fusilamiento, el coronel Aureliano Buendia habia de recordar aquella tarde remota en que su padre lo llevo a conocer el hielo. Macondo era entonces una aldea de veinte casas de barro y canabrava construidas a la orilla de un rio de aguas diafanas que se precipitaban por un lecho de piedras pulidas, blancas y enormes como huevos prehistoricos.");
        e1.setGenre("narrativa");
        e1.setTags(List.of("realismo magico", "memoria", "latinoamerica", "soledad"));
        e1.setSubmittedBy("Diego Rendon");
        e1.setCreatedAt(LocalDate.of(2025, 10, 15));
        e1.setStatus("publicado");
        e1.setCommunityScore(4.8);
        e1.setCuratorScore(4.9);
        e1.setCommentCount(24);
        e1.setViewCount(1520);
        e1.setFeatured(true);
        e1.setInterpretation(new Interpretation(
            "Publicada en 1967 durante el auge del Boom latinoamericano, esta novela se convierte en el estandarte del realismo magico. Garcia Marquez escribe en un contexto de profundos cambios politicos y sociales en Colombia y toda America Latina.",
            "El tema central es la ciclicidad del tiempo y la soledad como destino inevitable de la estirpe Buendia. El hielo funciona como simbolo del asombro ante lo desconocido, contrastando la inocencia de Macondo con su futuro tragico.",
            "Gabriel Garcia Marquez (1927-2014), premio Nobel de Literatura en 1982, es el maximo exponente del realismo magico. Su narrativa fusiona lo cotidiano con lo fantastico, creando universos donde lo imposible convive con lo mundano.",
            "El estilo se caracteriza por oraciones largas y envolventes, un tono nostalgico que mezcla pasado y futuro en una sola frase. La narracion en tercera persona omnisciente crea una distancia temporal que refuerza el sentido de cronica familiar."
        ));
        excerpts.put("1", e1);

        Excerpt e2 = new Excerpt();
        e2.setId("2");
        e2.setTitle("Poema 20");
        e2.setAuthor("Pablo Neruda");
        e2.setText("Puedo escribir los versos mas tristes esta noche.\nEscribir, por ejemplo: 'La noche esta estrellada,\ny tiritan, azules, los astros, a lo lejos.'\nEl viento de la noche gira en el cielo y canta.\nPuedo escribir los versos mas tristes esta noche.\nYo la quise, y a veces ella tambien me quiso.");
        e2.setGenre("poesia");
        e2.setTags(List.of("amor", "nostalgia", "noche", "perdida"));
        e2.setSubmittedBy("Ana Martinez");
        e2.setCreatedAt(LocalDate.of(2025, 11, 2));
        e2.setStatus("publicado");
        e2.setCommunityScore(4.6);
        e2.setCuratorScore(4.7);
        e2.setCommentCount(18);
        e2.setViewCount(980);
        e2.setFeatured(false);
        e2.setInterpretation(new Interpretation(
            "Escrito en 1924 como parte de 'Veinte poemas de amor y una cancion desesperada', pertenece a la etapa juvenil de Neruda. Chile vivia un periodo de modernizacion y el joven poeta canalizaba su intensidad emocional en versos que revolucionarian la poesia hispanica.",
            "El poema explora el desamor y la memoria desde la paradoja: escribir sobre la tristeza es a la vez un acto de dolor y de liberacion. La noche actua como espejo del vacio interior del poeta.",
            "Pablo Neruda (1904-1973), premio Nobel en 1971, es una de las voces mas influyentes de la poesia en espanol. Su obra evoluciono desde el romanticismo juvenil hasta la poesia politica comprometida.",
            "Versos libres con ritmo interno logrado mediante anaforas y repeticiones. El tono es confesional e intimo, con imagenes cosmicas (estrellas, viento, cielo) que amplifican la emocion personal a escala universal."
        ));
        excerpts.put("2", e2);

        Excerpt e3 = new Excerpt();
        e3.setId("3");
        e3.setTitle("El Aleph");
        e3.setAuthor("Jorge Luis Borges");
        e3.setText("En la parte inferior del escalon, hacia la derecha, vi una pequena esfera tornasolada, de casi intolerable fulgor. Al principio la crei giratoria; luego comprendi que ese movimiento era una ilusion producida por los vertiginosos espectaculos que encerraba. El Aleph tendria dos o tres centimetros de diametro, pero el espacio cosmico estaba ahi, sin disminucion de tamano.");
        e3.setGenre("narrativa");
        e3.setTags(List.of("infinito", "metafisica", "fantasia", "Buenos Aires"));
        e3.setSubmittedBy("Pedro Sanchez");
        e3.setCreatedAt(LocalDate.of(2025, 9, 20));
        e3.setStatus("publicado");
        e3.setCommunityScore(4.9);
        e3.setCuratorScore(5.0);
        e3.setCommentCount(31);
        e3.setViewCount(2100);
        e3.setFeatured(true);
        e3.setInterpretation(new Interpretation(
            "Publicado en 1945 en la revista Sur, este cuento aparece en un periodo donde Borges consolida su estilo unico. La posguerra mundial y las discusiones filosoficas sobre el infinito y la representacion influyen profundamente en su obra.",
            "El Aleph es un punto que contiene todos los puntos del universo simultaneamente. Borges explora los limites del lenguaje para describir lo indescriptible y cuestiona si la totalidad puede ser aprehendida por la mente humana.",
            "Jorge Luis Borges (1899-1986) es considerado uno de los escritores mas importantes del siglo XX. Su obra combina erudicion enciclopedica con imaginacion metafisica, creando laberintos literarios que desafian la percepcion de la realidad.",
            "Prosa precisa y economica con vocabulario culto. Borges emplea la primera persona para anclar lo fantastico en lo cotidiano. Las descripciones acumulativas del Aleph crean un efecto de vertigo controlado."
        ));
        excerpts.put("3", e3);

        Excerpt e4 = new Excerpt();
        e4.setId("4");
        e4.setTitle("Redondillas");
        e4.setAuthor("Sor Juana Ines de la Cruz");
        e4.setText("Hombres necios que acusais\na la mujer sin razon,\nsin ver que sois la ocasion\nde lo mismo que culpais:\nsi con ansia sin igual\nsolicitais su desden,\npor que quereis que obren bien\nsi las incitais al mal?");
        e4.setGenre("poesia");
        e4.setTags(List.of("feminismo", "critica social", "colonial", "satira"));
        e4.setSubmittedBy("Maria Lopez");
        e4.setCreatedAt(LocalDate.of(2025, 11, 10));
        e4.setStatus("publicado");
        e4.setCommunityScore(4.7);
        e4.setCuratorScore(4.8);
        e4.setCommentCount(22);
        e4.setViewCount(1340);
        e4.setFeatured(false);
        e4.setInterpretation(new Interpretation(
            "Escrito en el siglo XVII durante el Virreinato de Nueva Espana, este poema surge en una sociedad profundamente patriarcal donde la voz femenina intelectual era excepcional. Sor Juana desafio las convenciones de su epoca desde el convento.",
            "Las Redondillas son una critica directa a la hipocresia masculina que juzga a la mujer por comportamientos que el propio hombre provoca. Es un texto protofeminista que cuestiona las dobles morales de genero.",
            "Sor Juana Ines de la Cruz (1648-1695), llamada la Decima Musa, fue una monja jeronima, poetisa y filosofa novohispana. Es la figura mas importante de la literatura colonial hispanoamericana.",
            "Redondillas octosilabas con rima consonante ABBA. El tono es ironico y mordaz, usando preguntas retoricas como arma argumentativa. La estructura logica del poema funciona como un silogismo que desmonta la posicion masculina."
        ));
        excerpts.put("4", e4);

        Excerpt e5 = new Excerpt();
        e5.setId("5");
        e5.setTitle("Rayuela - Capitulo 7");
        e5.setAuthor("Julio Cortazar");
        e5.setText("Toco tu boca, con un dedo toco el borde de tu boca, voy dibujandola como si saliera de mi mano, como si por primera vez tu boca se entreabriera, y me basta cerrar los ojos para deshacerlo todo y recomenzar.");
        e5.setGenre("narrativa");
        e5.setTags(List.of("amor", "experimentacion", "Paris", "vanguardia"));
        e5.setSubmittedBy("Diego Rendon");
        e5.setCreatedAt(LocalDate.of(2025, 10, 28));
        e5.setStatus("publicado");
        e5.setCommunityScore(4.5);
        e5.setCuratorScore(4.6);
        e5.setCommentCount(15);
        e5.setViewCount(870);
        e5.setFeatured(false);
        e5.setInterpretation(new Interpretation(
            "Publicada en 1963, Rayuela es una de las novelas fundamentales del Boom latinoamericano. Cortazar la escribe desde Paris, influido por el surrealismo, el jazz y la filosofia existencialista.",
            "El capitulo 7 es un poema en prosa sobre el amor sensorial. El tacto reemplaza a la vista como sentido principal, creando una intimidad que se construye y destruye en un ciclo continuo.",
            "Julio Cortazar (1914-1984), argentino radicado en Paris, revoluciono la narrativa en espanol con su experimentacion formal. Su obra combina lo ludico con lo profundo, invitando al lector a ser complice activo.",
            "Prosa poetica sin puntuacion convencional, con ritmo hipnotico logrado mediante repeticiones y enumeraciones. La segunda persona crea intimidad directa. El texto fluye como un stream of consciousness sensorial."
        ));
        excerpts.put("5", e5);

        Excerpt e6 = new Excerpt();
        e6.setId("6");
        e6.setTitle("Romance Sonambulo");
        e6.setAuthor("Federico Garcia Lorca");
        e6.setText("Verde que te quiero verde.\nVerde viento. Verdes ramas.\nEl barco sobre la mar\ny el caballo en la montana.\nCon la sombra en la cintura\nella suena en su baranda,\nverde carne, pelo verde,\ncon ojos de fria plata.");
        e6.setGenre("poesia");
        e6.setTags(List.of("surrealismo", "gitano", "muerte", "verde"));
        e6.setSubmittedBy("Laura Garcia");
        e6.setCreatedAt(LocalDate.of(2025, 11, 15));
        e6.setStatus("publicado");
        e6.setCommunityScore(4.8);
        e6.setCuratorScore(4.9);
        e6.setCommentCount(20);
        e6.setViewCount(1150);
        e6.setFeatured(true);
        e6.setInterpretation(new Interpretation(
            "Perteneciente al 'Romancero Gitano' (1928), este poema se enmarca en la Generacion del 27 espanola. Lorca fusiona tradicion popular andaluza con vanguardia surrealista en un periodo de efervescencia cultural previo a la Guerra Civil.",
            "El verde domina como simbolo ambivalente: vida y muerte, deseo y fatalidad. El romance narra una historia de amor imposible tenida de presagios tragicos, donde lo onirico y lo real se confunden.",
            "Federico Garcia Lorca (1898-1936), poeta y dramaturgo granadino, es una de las figuras centrales de la literatura espanola del siglo XX. Fue asesinado al inicio de la Guerra Civil, convirtiendose en simbolo de la represion cultural.",
            "Romance octosilabo con estructura tradicional renovada por imagenes surrealistas. La repeticion del verde crea un efecto hipnotico. Lorca mezcla narracion y lirismo con una musicalidad que evoca el cante jondo andaluz."
        ));
        excerpts.put("6", e6);
    }

    private void seedComments() {
        List<Comment> comments1 = new ArrayList<>();
        Comment c1 = new Comment("c1", "1", "u3", "Maria Lopez", "ML",
            "La forma en que Garcia Marquez entrelaza pasado y futuro en una sola frase es magistral. El hielo como simbolo del descubrimiento me parece brillante.",
            12, LocalDateTime.of(2025, 10, 16, 14, 30));
        Comment reply1 = new Comment("c2", "1", "u2", "Diego Rendon", "DR",
            "Totalmente de acuerdo. Ademas, el hielo anticipa toda la fascinacion de los Buendia por lo nuevo, que termina siendo su perdicion.",
            8, LocalDateTime.of(2025, 10, 16, 15, 45));
        c1.getReplies().add(reply1);
        comments1.add(c1);

        Comment c3 = new Comment("c3", "1", "u5", "Laura Garcia", "LG",
            "Me impresiona como en tan pocas lineas ya establece el tono de toda la novela. Esa mezcla de nostalgia y profecia es unica.",
            6, LocalDateTime.of(2025, 10, 17, 9, 15));
        comments1.add(c3);
        commentsByExcerpt.put("1", comments1);

        List<Comment> comments2 = new ArrayList<>();
        Comment c4 = new Comment("c4", "2", "u1", "Ana Martinez", "AM",
            "Este poema me acompana desde la adolescencia. Cada vez que lo releo descubro un matiz nuevo en esa tristeza tan hermosa.",
            15, LocalDateTime.of(2025, 11, 3, 20, 0));
        comments2.add(c4);
        commentsByExcerpt.put("2", comments2);
    }

    // --- Excerpt operations ---
    public List<Excerpt> getAllExcerpts() {
        return new ArrayList<>(excerpts.values());
    }

    public Optional<Excerpt> getExcerptById(String id) {
        return Optional.ofNullable(excerpts.get(id));
    }

    public Excerpt createExcerpt(Excerpt excerpt) {
        String id = String.valueOf(excerptIdCounter.getAndIncrement());
        excerpt.setId(id);
        excerpt.setCreatedAt(LocalDate.now());
        excerpt.setStatus("pendiente");
        excerpt.setCommunityScore(0);
        excerpt.setCuratorScore(0);
        excerpt.setCommentCount(0);
        excerpt.setViewCount(0);
        excerpt.setFeatured(false);
        excerpts.put(id, excerpt);
        return excerpt;
    }

    public Optional<Excerpt> updateExcerptStatus(String id, String status) {
        Excerpt e = excerpts.get(id);
        if (e != null) {
            e.setStatus(status);
            return Optional.of(e);
        }
        return Optional.empty();
    }

    public Optional<Excerpt> toggleFeatured(String id) {
        Excerpt e = excerpts.get(id);
        if (e != null) {
            e.setFeatured(!e.isFeatured());
            return Optional.of(e);
        }
        return Optional.empty();
    }

    public boolean deleteExcerpt(String id) {
        return excerpts.remove(id) != null;
    }

    // --- User operations ---
    public List<User> getAllUsers() {
        return new ArrayList<>(users.values());
    }

    public Optional<User> getUserById(String id) {
        return Optional.ofNullable(users.get(id));
    }

    public User createUser(User user) {
        String id = "u" + userIdCounter.getAndIncrement();
        user.setId(id);
        user.setJoinedAt(LocalDate.now());
        user.setExcerptCount(0);
        user.setCommentCount(0);
        if (user.getRole() == null) user.setRole("lector");
        users.put(id, user);
        return user;
    }

    public Optional<User> updateUserRole(String id, String role) {
        User u = users.get(id);
        if (u != null) {
            u.setRole(role);
            return Optional.of(u);
        }
        return Optional.empty();
    }

    // --- Comment operations ---
    public List<Comment> getCommentsByExcerpt(String excerptId) {
        return commentsByExcerpt.getOrDefault(excerptId, new ArrayList<>());
    }

    public Comment addComment(String excerptId, Comment comment) {
        String id = "c" + commentIdCounter.getAndIncrement();
        comment.setId(id);
        comment.setExcerptId(excerptId);
        comment.setCreatedAt(LocalDateTime.now());
        comment.setLikes(0);
        commentsByExcerpt.computeIfAbsent(excerptId, k -> new ArrayList<>()).add(comment);

        Excerpt e = excerpts.get(excerptId);
        if (e != null) e.setCommentCount(e.getCommentCount() + 1);

        return comment;
    }

    // --- Score operations ---
    public Optional<Excerpt> rateCommunity(String excerptId, double score) {
        Excerpt e = excerpts.get(excerptId);
        if (e != null) {
            e.setCommunityScore(Math.round(((e.getCommunityScore() + score) / 2.0) * 10.0) / 10.0);
            return Optional.of(e);
        }
        return Optional.empty();
    }

    public Optional<Excerpt> rateCurator(String excerptId, double score) {
        Excerpt e = excerpts.get(excerptId);
        if (e != null) {
            e.setCuratorScore(score);
            return Optional.of(e);
        }
        return Optional.empty();
    }
}
