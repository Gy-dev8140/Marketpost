package com.assigame.backend;

import com.assigame.backend.model.Message;
import com.assigame.backend.model.Order;
import com.assigame.backend.model.Product;
import com.assigame.backend.model.User;
import com.assigame.backend.repository.MessageRepository;
import com.assigame.backend.repository.OrderRepository;
import com.assigame.backend.repository.ProductRepository;
import com.assigame.backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@SpringBootApplication
public class BackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendApplication.class, args);
    }

    @Bean
    public CommandLineRunner demoData(
            UserRepository userRepository,
            ProductRepository productRepository,
            OrderRepository orderRepository,
            MessageRepository messageRepository) {
        return args -> {
            // Check if database is empty before seeding
            if (userRepository.count() == 0) {
                String now = LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
                String minus1d = LocalDateTime.now().minusDays(1).format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
                String minus2d = LocalDateTime.now().minusDays(2).format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
                String minus3d = LocalDateTime.now().minusDays(3).format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
                String minus4d = LocalDateTime.now().minusDays(4).format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);

                // Create initial users
                User admin = new User(
                        "usr_admin",
                        "admin@assigame.com",
                        "admin",
                        null,
                        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
                        "Administrateur principal d'ASSIGAME. Modérateur et gestionnaire des flux financiers.",
                        now
                );
                User retroMerchant = new User(
                        "usr_retro",
                        "retro_shop@assigame.com",
                        "merchant",
                        "Retro Gaming Club",
                        "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150",
                        "Spécialiste de la Game Boy, Super Nintendo et du retrogaming des années 90-2000.",
                        now
                );
                User geekMerchant = new User(
                        "usr_geek",
                        "geek_store@assigame.com",
                        "merchant",
                        "Geek & Co",
                        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
                        "Figurines officielles, goodies, mangas et t-shirts pour passionnés de pop culture.",
                        now
                );
                User lucasVisitor = new User(
                        "usr_lucas",
                        "buyer_lucas@gmail.com",
                        "visitor",
                        null,
                        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
                        "Passionné de RPG japonais et de jeux de cartes stratégiques.",
                        now
                );
                User emmaVisitor = new User(
                        "usr_emma",
                        "buyer_emma@gmail.com",
                        "visitor",
                        null,
                        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
                        "Chasseuse de trésors vintage et gameuse casual sur Switch.",
                        now
                );

                userRepository.save(admin);
                userRepository.save(retroMerchant);
                userRepository.save(geekMerchant);
                userRepository.save(lucasVisitor);
                userRepository.save(emmaVisitor);

                // Create initial products
                Product prod1 = new Product(
                        "prod_1",
                        "usr_retro",
                        "Retro Gaming Club",
                        "Zelda: Tears of the Kingdom (Switch)",
                        "Jeu en excellent état. Boîte d'origine complète en français. Un chef d'œuvre que je revends après l'avoir terminé à 100% !",
                        30000.0,
                        "Jeux Vidéo",
                        3,
                        "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600",
                        minus2d
                );
                Product prod2 = new Product(
                        "prod_2",
                        "usr_retro",
                        "Retro Gaming Club",
                        "Console Game Boy Color (Lime Green)",
                        "Console d'origine en parfait état de marche. Écran sans rayures profondes, haut-parleur puissant, cache pile d'origine présent.",
                        60000.0,
                        "Consoles & Accessoires",
                        1,
                        "https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=600",
                        minus3d
                );
                Product prod3 = new Product(
                        "prod_3",
                        "usr_geek",
                        "Geek & Co",
                        "Sweat-shirt Vintage PlayStation logo 1994",
                        "Sweat à capuche officiel de couleur gris chiné avec logo PS1 brodé sur le torse. Taille M, matière très douce et épaisse.",
                        20000.0,
                        "Vêtements Geek",
                        8,
                        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600",
                        minus1d
                );
                Product prod4 = new Product(
                        "prod_4",
                        "usr_geek",
                        "Geek & Co",
                        "Figurine Nendoroid Link - Breath of the Wild",
                        "Figurine articulée de marque Good Smile Company. Neuve, boîte scellée avec tous les accessoires (arc, flèche archéonique, tablette Sheikah).",
                        35000.0,
                        "Figurines & Goodies",
                        5,
                        "https://images.unsplash.com/photo-1608889174633-832235ed94d6?w=600",
                        minus1d
                );
                Product prod5 = new Product(
    "prod_5",
    "usr_geek",
    "Geek & Co",
    "L'Île Interdite - Jeu de société coopératif",
    "Excellent jeu coopératif pour toute la famille. Matériel de très bonne qualité, boîte métal d'origine. Complet et en parfait état.",
    12000.0,
    "Jeux de Société",
    12,
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600",
    minus4d
);

                productRepository.save(prod1);
                productRepository.save(prod2);
                productRepository.save(prod3);
                productRepository.save(prod4);
                productRepository.save(prod5);

                // Create initial orders
                Order ord1 = new Order(
                        "ord_1",
                        "prod_1",
                        "Zelda: Tears of the Kingdom (Switch)",
                        30000.0,
                        "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600",
                        "usr_lucas",
                        "buyer_lucas@gmail.com",
                        "usr_retro",
                        "Retro Gaming Club",
                        1,
                        30000.0,
                        "completed",
                        "Carte Bancaire",
                        minus1d
                );
                Order ord2 = new Order(
                        "ord_2",
                        "prod_3",
                        "Sweat-shirt Vintage PlayStation logo 1994",
                        20000.0,
                        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600",
                        "usr_emma",
                        "buyer_emma@gmail.com",
                        "usr_geek",
                        "Geek & Co",
                        2,
                        40000.0,
                        "shipped",
                        "PayPal",
                        now
                );

                orderRepository.save(ord1);
                orderRepository.save(ord2);

                // Create initial messages
                Message msg1 = new Message(
                        "msg_1",
                        "usr_lucas",
                        "buyer_lucas@gmail.com",
                        "visitor",
                        "usr_retro",
                        "retro_shop@assigame.com",
                        "merchant",
                        "prod_1",
                        "Zelda: Tears of the Kingdom (Switch)",
                        "Bonjour, le jeu est-il toujours disponible ? Je peux l'acheter dès aujourd'hui.",
                        minus1d
                );
                Message msg2 = new Message(
                        "msg_2",
                        "usr_retro",
                        "retro_shop@assigame.com",
                        "merchant",
                        "usr_lucas",
                        "buyer_lucas@gmail.com",
                        "visitor",
                        "prod_1",
                        "Zelda: Tears of the Kingdom (Switch)",
                        "Bonjour Lucas ! Oui, le jeu est toujours en stock. Je peux vous l'expédier dès demain matin.",
                        minus1d
                );
                Message msg3 = new Message(
                        "msg_3",
                        "usr_lucas",
                        "buyer_lucas@gmail.com",
                        "visitor",
                        "usr_retro",
                        "retro_shop@assigame.com",
                        "merchant",
                        "prod_1",
                        "Zelda: Tears of the Kingdom (Switch)",
                        "Super ! Je viens de valider la commande. Merci beaucoup !",
                        minus1d
                );

                messageRepository.save(msg1);
                messageRepository.save(msg2);
                messageRepository.save(msg3);
            }
        };
    }
}
